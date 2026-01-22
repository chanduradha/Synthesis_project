# import datetime
# import subprocess
# import platform
# from passlib.context import CryptContext
# from asyncua import ua
# import logging
#
#
# def ping_host(ip: str) -> bool:
#     """Ping the host to check if reachable (Windows compatible)."""
#     try:
#         result = subprocess.run(["ping", "-n", "1", ip], capture_output=True)
#         return result.returncode == 0
#     except Exception:
#         return False
#
#
# logger = logging.getLogger(__name__)
#
# async def get_all_variable_nodes(node):
#     nodes = []
#     try:
#         for child in await node.get_children():
#             try:
#                 node_class = await child.read_node_class()
#                 if node_class == ua.NodeClass.Variable:
#                     nodes.append(child)
#                 elif node_class == ua.NodeClass.Object:
#                     nodes.extend(await get_all_variable_nodes(child))
#             except Exception as e:
#                 logger.warning(f"Failed reading node class: {e}")
#     except Exception as e:
#         logger.warning(f"Failed getting children: {e}")
#     return nodes
#
#
# # --- Helper: Convert OPC UA value to JSON-safe type ---
# def safe_value(val):
#     """Convert complex OPC UA values to JSON-safe types."""
#     try:
#         if isinstance(val, (str, int, float, bool)) or val is None:
#             return val
#         elif isinstance(val, datetime):
#             return val.isoformat()
#         elif isinstance(val, bytes):
#             return val.decode(errors="ignore")
#         elif isinstance(val, list):
#             return [safe_value(v) for v in val]
#         elif isinstance(val, dict):
#             return {k: safe_value(v) for k, v in val.items()}
#         else:
#             return str(val)  # fallback for types like ServerStatusDataType
#     except Exception:
#         return str(val)
#
#
#
# pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
#
# def get_password_hash(password: str) -> str:
#     return pwd_context.hash(password)
#
# def verify_password(plain_password: str, hashed_password: str) -> bool:
#     return pwd_context.verify(plain_password, hashed_password)




import datetime
import re
import subprocess
import platform
from passlib.context import CryptContext
from asyncua import ua, Client
import logging


def ping_host(ip: str) -> bool:
    """Ping the host to check if reachable (Windows compatible)."""
    try:
        result = subprocess.run(["ping", "-n", "1", ip], capture_output=True)
        return result.returncode == 0
    except Exception:
        return False


logger = logging.getLogger(__name__)

async def get_all_variable_nodes(node):
    nodes = []
    try:
        for child in await node.get_children():
            try:
                node_class = await child.read_node_class()
                if node_class == ua.NodeClass.Variable:
                    nodes.append(child)
                elif node_class == ua.NodeClass.Object:
                    nodes.extend(await get_all_variable_nodes(child))
            except Exception as e:
                logger.warning(f"Failed reading node class: {e}")
    except Exception as e:
        logger.warning(f"Failed getting children: {e}")
    return nodes


# --- Helper: Convert OPC UA value to JSON-safe type ---
def safe_value(val):
    """Convert complex OPC UA values to JSON-safe types."""
    try:
        if isinstance(val, (str, int, float, bool)) or val is None:
            return val
        elif isinstance(val, datetime):
            return val.isoformat()
        elif isinstance(val, bytes):
            return val.decode(errors="ignore")
        elif isinstance(val, list):
            return [safe_value(v) for v in val]
        elif isinstance(val, dict):
            return {k: safe_value(v) for k, v in val.items()}
        else:
            return str(val)  # fallback for types like ServerStatusDataType
    except Exception:
        return str(val)



pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)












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

