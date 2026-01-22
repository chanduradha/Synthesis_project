import asyncio

import json
import logging
import re
import socket
import subprocess
from datetime import datetime
from typing import Dict, Any

from asyncua import Client, ua
from fastapi import APIRouter, Depends, HTTPException, Form
from fastapi import WebSocket, WebSocketDisconnect

from sqlalchemy.orm import Session


from db import get_db
from models import OPCUAConnection, OPCUAProgramData
# from utils import ping_host
from utils import ping_host, logger, get_all_variable_nodes, safe_value

router = APIRouter()








@router.get("/check_server/{machine_name}/{ip}/{port}")
async def check_opcua_server(machine_name: str, ip: str, port: int, db: Session = Depends(get_db)):
    endpoint = f"opc.tcp://{ip}:{port}"

    # Step 1: Ping test
    is_reachable = await asyncio.to_thread(ping_host, ip)
    if not is_reachable:
        return {
            "status": "error",
            "message": f"❌ Machine {ip} not reachable",
            "machine_name": machine_name,
            "ip_address": ip,
            "port": port
        }

    try:
        # Step 2: Get endpoint list (use temporary client)
        client = Client(endpoint)
        try:
            await client.connect()
            endpoints = await client.get_endpoints()
        finally:
            await client.disconnect()

        if not endpoints:
            return {
                "status": "error",
                "message": "⚠️ No OPC UA server detected at given IP and port",
                "machine_name": machine_name,
                "ip_address": ip,
                "port": port
            }

        # Step 3: Try anonymous connection
        anon_client = Client(endpoint)
        try:
            await anon_client.connect()
            await anon_client.disconnect()

            # ✅ Insert record only if connected successfully
            new_connection = OPCUAConnection(
                machine_name=machine_name,
                ip_address=ip,
                port=port,
                endpoint_url=endpoint,
                status="Connected",
            )
            db.add(new_connection)
            db.commit()
            db.refresh(new_connection)

            return {
                "status": "success",
                "message": f"✅ Connected anonymously to {endpoint}",
                "security": "None or Anonymous allowed",
                "machine_name": machine_name,
                "ip_address": ip,
                "port": port,
                "id": new_connection.id,
            }

        except Exception as e:
            await anon_client.disconnect()
            error_str = str(e)

            # Step 4: Analyze endpoint security modes
            results = []
            for ep in endpoints:
                token_policies = [tp.PolicyId for tp in ep.UserIdentityTokens]
                results.append({
                    "endpoint_url": ep.EndpointUrl,
                    "security_policy": ep.SecurityPolicyUri.split("#")[-1],
                    "security_mode": ep.SecurityMode.name,
                    "user_token_policies": token_policies
                })

            # Step 5: Detect specific failure cause
            if "BadIdentityTokenInvalid" in error_str or "UserIdentity" in error_str:
                return {
                    "status": "info",
                    "message": "🔐 Server requires username and password authentication",
                    "available_endpoints": results,
                    "machine_name": machine_name,
                    "ip_address": ip,
                    "port": port
                }

            if "certificate" in error_str.lower() or "security" in error_str.lower():
                return {
                    "status": "info",
                    "message": "🔏 Server requires valid certificate authentication",
                    "available_endpoints": results,
                    "machine_name": machine_name,
                    "ip_address": ip,
                    "port": port
                }

            return {
                "status": "error",
                "message": f"⚠️ Could not connect anonymously — {error_str}",
                "available_endpoints": results,
                "machine_name": machine_name,
                "ip_address": ip,
                "port": port
            }

    except Exception as e:
        error_str = str(e)

        # Authentication-specific messages
        if "BadIdentityTokenInvalid" in error_str or "UserIdentity" in error_str:
            return {
                "status": "info",
                "message": "🔐 Server requires username and password authentication",
                "machine_name": machine_name,
                "ip_address": ip,
                "port": port
            }

        if "certificate" in error_str.lower() or "security" in error_str.lower():
            return {
                "status": "info",
                "message": "🔏 Server requires valid certificate authentication",
                "machine_name": machine_name,
                "ip_address": ip,
                "port": port
            }

        return {
            "status": "error",
            "message": f"❌ No OPC UA server found or connection refused: {error_str}",
            "machine_name": machine_name,
            "ip_address": ip,
            "port": port
        }


@router.get("/connect_with_password/{machine_name}/{ip}/{port}")
async def connect_opcua_with_auth(
    machine_name: str,
    ip: str,
    port: int,
    username: str,
    password: str,
    db: Session = Depends(get_db)
):
    """
    Try to connect to an OPC UA server with username & password authentication.
    - Ping host
    - Try connecting with credentials
    - Insert record if successful (stores username & password too)
    """
    endpoint = f"opc.tcp://{ip}:{port}"

    # Step 1: Ping test
    is_reachable = await asyncio.to_thread(ping_host, ip)
    if not is_reachable:
        return {
            "status": "error",
            "message": f"❌ Machine {ip} not reachable",
            "machine_name": machine_name,
            "ip_address": ip,
            "port": port
        }

    try:
        # Step 2: Try to connect using credentials
        client = Client(endpoint)
        client.set_user(username)
        client.set_password(password)

        try:
            await client.connect()
            # Optional: Read server info
            namespaces = await client.get_namespace_array()
            await client.disconnect()

            # ✅ Insert record only if successful
            new_connection = OPCUAConnection(
                machine_name=machine_name,
                ip_address=ip,
                port=port,
                endpoint_url=endpoint,
                username=username,
                password=password,  # store credentials
                status="Authenticated Connected",
            )
            db.add(new_connection)
            db.commit()
            db.refresh(new_connection)

            return {
                "status": "success",
                "message": f"✅ Authenticated connection successful to {endpoint}",
                "server_namespaces": namespaces,
                "machine_name": machine_name,
                "ip_address": ip,
                "port": port,
                "connection_id": new_connection.id
            }

        except Exception as e:
            await client.disconnect()
            error_str = str(e)

            # Step 3: Interpret common authentication or security failures
            if "BadUserAccessDenied" in error_str or "BadIdentityTokenRejected" in error_str:
                return {
                    "status": "error",
                    "message": "🔒 Invalid username or password",
                    "machine_name": machine_name,
                    "ip_address": ip,
                    "port": port
                }

            if "certificate" in error_str.lower() or "security" in error_str.lower():
                return {
                    "status": "info",
                    "message": "🔏 Server requires valid certificate authentication",
                    "machine_name": machine_name,
                    "ip_address": ip,
                    "port": port
                }

            return {
                "status": "error",
                "message": f"⚠️ Could not authenticate — {error_str}",
                "machine_name": machine_name,
                "ip_address": ip,
                "port": port
            }

    except Exception as e:
        return {
            "status": "error",
            "message": f"❌ Connection failed: {str(e)}",
            "machine_name": machine_name,
            "ip_address": ip,
            "port": port
        }




#working below

#
# async def browse_nodes_recursively(client, node):
#     """
#     Recursively browse all nodes and return as nested dict.
#     """
#     try:
#         display_name = (await node.read_display_name()).Text
#     except:
#         display_name = "Unknown"
#
#     result = {
#         "node_id": str(node.nodeid),
#         "display_name": display_name,
#         "children": []
#     }
#
#     try:
#         children = await node.get_children()
#         for child in children:
#             child_info = await browse_nodes_recursively(client, child)
#             result["children"].append(child_info)
#     except Exception:
#         pass
#
#     return result
#
#
# @router.get("/browse_server_nodes/{connection_id}")
# async def browse_opcua_nodes(connection_id: int, db: Session = Depends(get_db)):
#     """
#     Return full OPC UA node structure as JSON.
#     """
#     # --- Fetch connection ---
#     conn = db.query(OPCUAConnection).filter(OPCUAConnection.id == connection_id).first()
#     if not conn:
#         raise HTTPException(status_code=404, detail="Connection ID not found")
#
#     endpoint = conn.endpoint_url
#     username = conn.username
#     password = conn.password
#
#     try:
#         client = Client(endpoint)
#         if username and password:
#             client.set_user(username)
#             client.set_password(password)
#
#         await client.connect()
#         root = client.get_root_node()
#
#         structure = await browse_nodes_recursively(client, root)
#         await client.disconnect()
#
#         return {
#             "status": "success",
#             "message": f"✅ Retrieved node structure for {conn.machine_name}",
#             "endpoint": endpoint,
#             "node_structure": structure
#         }
#
#     except Exception as e:
#         try:
#             await client.disconnect()
#         except:
#             pass
#         raise HTTPException(status_code=500, detail=f"Failed to browse OPC UA server: {str(e)}")
#
#


@router.get("/opcua-connections")
def get_all_opcua_connections(db: Session = Depends(get_db)):
    connections = db.query(OPCUAConnection).all()

    return {
        "status": "success",
        "count": len(connections),
        "data": [
            {
                "id": conn.id,
                "machine_name": conn.machine_name,
                "ip_address": conn.ip_address,
                "port": conn.port,
                "endpoint_url": conn.endpoint_url,
                "username": conn.username,
                # ❗ Password intentionally excluded for security
                "status": conn.status,
                "created_at": conn.created_at
            }
            for conn in connections
        ]
    }





@router.get("/program-data/{opcua_connection_id}")
def get_program_data(opcua_connection_id: int, db: Session = Depends(get_db)):
    """
    Retrieve all OPCUAProgramData rows matching the given opcua_connection_id.
    """
    data = db.query(OPCUAProgramData).filter(
        OPCUAProgramData.opcua_connection_id == opcua_connection_id
    ).all()

    if not data:
        raise HTTPException(status_code=404, detail="No program data found for this connection ID")

    return {
        "connection_id": opcua_connection_id,
        "count": len(data),
        "program_data": [
            {
                "id": row.id,
                "stator": row.stator,
                "tooling": row.tooling,
                "spool": row.spool,
                "winding_program": row.winding_program
            }
            for row in data
        ]
    }

@router.put("/program-data/{id}")
def update_program_data(
    id: int,
    stator: str = Form(None),
    tooling: str = Form(None),
    spool: str = Form(None),
    winding_program: str = Form(None),
    db: Session = Depends(get_db)
):
    """
    Update an existing OPCUAProgramData record (excluding id and opcua_connection_id).
    Only provided fields will be updated.
    """
    # --- Fetch record ---
    program_data = db.query(OPCUAProgramData).filter(OPCUAProgramData.id == id).first()

    if not program_data:
        raise HTTPException(status_code=404, detail="Program data not found")

    # --- Update fields if provided ---
    if stator is not None:
        program_data.stator = stator
    if tooling is not None:
        program_data.tooling = tooling
    if spool is not None:
        program_data.spool = spool
    if winding_program is not None:
        program_data.winding_program = winding_program

    # --- Commit changes ---
    db.commit()
    db.refresh(program_data)

    return {
        "message": "Program data updated successfully.",
        "updated_data": {
            "id": program_data.id,
            "opcua_connection_id": program_data.opcua_connection_id,
            "stator": program_data.stator,
            "tooling": program_data.tooling,
            "spool": program_data.spool,
            "winding_program": program_data.winding_program
        }
    }


@router.post("/program-data/")
def create_program_data(
    opcua_connection_id: int = Form(...),
    stator: str = Form(None),
    tooling: str = Form(None),
    spool: str = Form(None),
    winding_program: str = Form(None),
    db: Session = Depends(get_db)
):
    """
    Create a new OPCUAProgramData entry for a given OPC UA connection.
    """
    # --- Check if the connection exists (optional but recommended) ---
    connection = db.query(OPCUAConnection).filter(OPCUAConnection.id == opcua_connection_id).first()
    if not connection:
        raise HTTPException(status_code=404, detail="OPC UA connection ID not found")

    # --- Create new record ---
    new_program_data = OPCUAProgramData(
        opcua_connection_id=opcua_connection_id,
        stator=stator,
        tooling=tooling,
        spool=spool,
        winding_program=winding_program
    )

    # --- Add and commit ---
    db.add(new_program_data)
    db.commit()
    db.refresh(new_program_data)

    return {
        "message": "Program data added successfully.",
        "created_data": {
            "id": new_program_data.id,
            "opcua_connection_id": new_program_data.opcua_connection_id,
            "stator": new_program_data.stator,
            "tooling": new_program_data.tooling,
            "spool": new_program_data.spool,
            "winding_program": new_program_data.winding_program
        }
    }


@router.delete("/program-data/")
def delete_program_data(
    opcua_connection_id: int = Form(...),
    stator: str = Form(None),
    tooling: str = Form(None),
    spool: str = Form(None),
    winding_program: str = Form(None),
    db: Session = Depends(get_db)
):
    """
    Delete an OPCUAProgramData record that exactly matches the given parameters.
    """
    # --- Build the query dynamically based on provided fields ---
    query = db.query(OPCUAProgramData).filter(OPCUAProgramData.opcua_connection_id == opcua_connection_id)

    if stator is not None:
        query = query.filter(OPCUAProgramData.stator == stator)
    if tooling is not None:
        query = query.filter(OPCUAProgramData.tooling == tooling)
    if spool is not None:
        query = query.filter(OPCUAProgramData.spool == spool)
    if winding_program is not None:
        query = query.filter(OPCUAProgramData.winding_program == winding_program)

    # --- Fetch matching record ---
    record = query.first()

    if not record:
        raise HTTPException(status_code=404, detail="No matching program data found for the given parameters")

    # --- Delete and commit ---
    db.delete(record)
    db.commit()

    return {
        "message": "Program data deleted successfully.",
        "deleted_data": {
            "id": record.id,
            "opcua_connection_id": record.opcua_connection_id,
            "stator": record.stator,
            "tooling": record.tooling,
            "spool": record.spool,
            "winding_program": record.winding_program
        }
    }



def nodeid_to_canonical(nodeid: ua.NodeId) -> str:
    """
    Convert ua.NodeId to OPC UA canonical string.
    IMPORTANT:
    - String identifiers are returned EXACTLY as-is.
    """

    ns = nodeid.NamespaceIndex
    identifier = nodeid.Identifier
    id_type = nodeid.NodeIdType

    if id_type == ua.NodeIdType.Numeric:
        return f"ns={ns};i={identifier}"

    if id_type == ua.NodeIdType.String:
        # DO NOT touch identifier — quotes are meaningful
        return f"ns={ns};s={identifier}"

    if id_type == ua.NodeIdType.Guid:
        return f"ns={ns};g={identifier}"

    if id_type == ua.NodeIdType.ByteString:
        return f"ns={ns};b={identifier.hex()}"

    return f"ns={ns};s={identifier}"

async def browse_nodes_recursively(client: Client, node):
    try:
        display_name = (await node.read_display_name()).Text
    except Exception:
        display_name = "Unknown"

    nodeid = node.nodeid

    result = {
        # ✅ SAFE node_id (directly usable in read WS)
        "node_id": nodeid_to_canonical(nodeid),

        # 🔍 Debug / informational only
        "node_id_structured": {
            "namespace": nodeid.NamespaceIndex,
            "identifier": str(nodeid.Identifier),
            "identifier_type": nodeid.NodeIdType.name
        },
        "display_name": display_name,
        "children": []
    }

    try:
        children = await node.get_children()
        for child in children:
            result["children"].append(
                await browse_nodes_recursively(client, child)
            )
    except Exception:
        pass

    return result



@router.get("/browse_server_nodes/{connection_id}")
async def browse_opcua_nodes(
    connection_id: int,
    db: Session = Depends(get_db)
):
    """
    Browse OPC UA server and return nodes with
    canonical OPC UA NodeIds.
    """

    # -----------------------------
    # Fetch connection from DB
    # -----------------------------
    conn = db.query(OPCUAConnection).filter(
        OPCUAConnection.id == connection_id
    ).first()

    if not conn:
        raise HTTPException(
            status_code=404,
            detail="Connection ID not found"
        )

    client: Client | None = None

    try:
        # -----------------------------
        # OPC UA connect
        # -----------------------------
        client = Client(conn.endpoint_url)

        if conn.username and conn.password:
            client.set_user(conn.username)
            client.set_password(conn.password)

        await client.connect()

        # -----------------------------
        # Browse from Root
        # -----------------------------
        root = client.get_root_node()
        structure = await browse_nodes_recursively(client, root)

        return {
            "status": "success",
            "message": f"✅ Retrieved node structure for {conn.machine_name}",
            "endpoint": conn.endpoint_url,
            "node_structure": structure
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to browse OPC UA server: {str(e)}"
        )

    finally:
        if client:
            try:
                await client.disconnect()
            except:
                pass





def parse_nodeid(nodeid_raw: str | ua.NodeId) -> ua.NodeId:
    """
    Robust NodeId parser.

    Supports:
    - ua.NodeId object
    - ns=2;i=2
    - ns=2;s=MyString
    - ns=2;g=GUID
    - ns=2;b=opaque
    - NodeId(Identifier=2, NamespaceIndex=2, NodeIdType=...)
    - NodeId(ns=2, i=2)
    """

    # Already a NodeId object
    if isinstance(nodeid_raw, ua.NodeId):
        return nodeid_raw

    nodeid_str = str(nodeid_raw).strip()

    # -------------------------------------------------
    # Standard OPC UA string format: ns=X;i=Y / s= / g=
    # -------------------------------------------------
    if nodeid_str.startswith("ns="):
        parts = nodeid_str.split(";")
        namespace = None
        identifier = None

        for part in parts:
            if part.startswith("ns="):
                namespace = int(part[3:])
            elif part.startswith("i="):
                identifier = int(part[2:])
            elif part.startswith("s="):
                identifier = part[2:]
            elif part.startswith("g="):
                identifier = part[2:]
            elif part.startswith("b="):
                identifier = part[2:]

        if namespace is None or identifier is None:
            raise ValueError(f"Invalid OPC UA NodeId string: {nodeid_str}")

        return ua.NodeId(identifier, namespace)

    # -------------------------------------------------
    # Python repr format: NodeId(...)
    # -------------------------------------------------
    if nodeid_str.startswith("NodeId("):
        # Pattern: NodeId(Identifier=2, NamespaceIndex=2)
        match = re.search(
            r"Identifier=([^,\)]+),\s*NamespaceIndex=(\d+)",
            nodeid_str
        )
        if match:
            identifier_raw = match.group(1).strip()
            namespace = int(match.group(2))

            try:
                identifier = int(identifier_raw)
            except ValueError:
                identifier = identifier_raw.strip("'\"")

            return ua.NodeId(identifier, namespace)

        # Pattern: NodeId(ns=2, i=2)
        match = re.search(
            r"ns=(\d+).*?[is]=([^,\)]+)",
            nodeid_str
        )
        if match:
            namespace = int(match.group(1))
            identifier_raw = match.group(2)

            try:
                identifier = int(identifier_raw)
            except ValueError:
                identifier = identifier_raw.strip("'\"")

            return ua.NodeId(identifier, namespace)

        raise ValueError(f"Unsupported NodeId representation: {nodeid_str}")

    raise ValueError(f"Unsupported NodeId format: {nodeid_str}")



@router.websocket("/ws/read_opcua_nodes/")
async def ws_read_opcua_nodes(websocket: WebSocket):
    await websocket.accept()

    db: Session | None = None
    client: Client | None = None

    try:
        # ---------------------------------------
        # Receive initial payload
        # ---------------------------------------
        payload = json.loads(await websocket.receive_text())

        connection_id = payload.get("connection_id")
        node_list = payload.get("nodes", [])
        interval = payload.get("interval", 1)

        if not connection_id or not node_list:
            await websocket.send_json({
                "status": "error",
                "message": "connection_id and nodes are required"
            })
            return

        # ---------------------------------------
        # DB lookup
        # ---------------------------------------
        db = next(get_db())
        conn = db.query(OPCUAConnection).filter(
            OPCUAConnection.id == connection_id
        ).first()

        if not conn:
            await websocket.send_json({
                "status": "error",
                "message": "Invalid connection ID"
            })
            return

        # ---------------------------------------
        # OPC UA connect
        # ---------------------------------------
        client = Client(conn.endpoint_url)

        if conn.username and conn.password:
            client.set_user(conn.username)
            client.set_password(conn.password)

        await client.connect()

        await websocket.send_json({
            "status": "connected",
            "endpoint": conn.endpoint_url
        })

        # ---------------------------------------
        # Prepare nodes (ANY format supported)
        # ---------------------------------------
        nodes = []

        for item in node_list:
            raw_nodeid = item.get("node_id")
            display_name = item.get("display_name", raw_nodeid)

            try:
                parsed_nodeid = parse_nodeid(raw_nodeid)
                node = client.get_node(parsed_nodeid)

                nodes.append({
                    "node": node,
                    "raw_nodeid": raw_nodeid,
                    "display_name": display_name
                })
            except Exception as e:
                await websocket.send_json({
                    "warning": f"Skipping node {raw_nodeid}: {str(e)}"
                })

        if not nodes:
            await websocket.send_json({
                "status": "error",
                "message": "No valid nodes to read"
            })
            return

        # ---------------------------------------
        # Continuous read loop
        # ---------------------------------------
        while True:
            results = []

            for n in nodes:
                try:
                    value = await asyncio.wait_for(
                        n["node"].read_value(),
                        timeout=2
                    )
                    dv = await n["node"].read_data_value()

                    results.append({
                        "display_name": n["display_name"],
                        "node_id": n["raw_nodeid"],
                        "value": value,
                        "datatype": dv.Value.VariantType.name,
                        "status": dv.StatusCode.name
                    })

                except asyncio.TimeoutError:
                    results.append({
                        "display_name": n["display_name"],
                        "node_id": n["raw_nodeid"],
                        "error": "Read timeout"
                    })

                except Exception as e:
                    results.append({
                        "display_name": n["display_name"],
                        "node_id": n["raw_nodeid"],
                        "error": str(e)
                    })

            await websocket.send_json({
                "status": "success",
                "timestamp": datetime.now().isoformat(),
                "data": results
            })

            await asyncio.sleep(interval)

    except WebSocketDisconnect:
        pass

    except Exception as e:
        try:
            await websocket.send_json({
                "status": "error",
                "message": str(e)
            })
        except:
            pass

    finally:
        if client:
            try:
                await client.disconnect()
            except:
                pass

        if db:
            db.close()

        await websocket.close()