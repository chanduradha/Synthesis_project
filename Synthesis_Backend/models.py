#
# from pydantic import BaseModel
# from sqlalchemy import Column, String, Integer, ForeignKey, DateTime, func, UniqueConstraint
# from sqlalchemy.orm import relationship
#
# from db import Base
#
#
# class ConnectionRequest(BaseModel):
#     ip: str
#     port: int
#
#
#
#
#
#
# class OPCUAConnection(Base):
#     __tablename__ = "opcua_connections"
#
#     id = Column(Integer, primary_key=True, index=True)
#     machine_name = Column(String, nullable=False)
#     ip_address = Column(String, nullable=False)
#     port = Column(Integer, nullable=False)
#     endpoint_url = Column(String, nullable=False)
#     username = Column(String, nullable=True)
#     password = Column(String, nullable=True)
#     status = Column(String, nullable=False)
#     created_at = Column(DateTime(timezone=True), server_default=func.now())
#
# class OPCUAProgramData(Base):
#     __tablename__ = "opcua_program_data"
#
#     id = Column(Integer, primary_key=True, index=True)
#     opcua_connection_id = Column(Integer, ForeignKey("opcua_connections.id"), nullable=False)
#
#     stator = Column(String, nullable=True)
#     tooling = Column(String, nullable=True)
#     spool = Column(String, nullable=True)
#     winding_program = Column(String, nullable=True)
#
#     # Relationship to the OPCUAConnection table
#     opcua_connection = relationship("OPCUAConnection", backref="program_data")
#
# class User(Base):
#     __tablename__ = "users"
#
#     id = Column(Integer, primary_key=True, index=True)
#     username = Column(String, index=True)
#     hashed_password = Column(String)
#     role = Column(String)
#
#     __table_args__ = (
#         UniqueConstraint("username", "role", name="uix_username_role"),
#     )





from pydantic import BaseModel
from sqlalchemy import Column, String, Integer, ForeignKey, DateTime, func, UniqueConstraint
from sqlalchemy.orm import relationship

from db import Base


class ConnectionRequest(BaseModel):
    ip: str
    port: int






class OPCUAConnection(Base):
    __tablename__ = "opcua_connections"

    id = Column(Integer, primary_key=True, index=True)
    machine_name = Column(String, nullable=False)
    ip_address = Column(String, nullable=False)
    port = Column(Integer, nullable=False)
    endpoint_url = Column(String, nullable=False)
    username = Column(String, nullable=True)
    password = Column(String, nullable=True)
    status = Column(String, nullable=False)
    image_path = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class OPCUAProgramData(Base):
    __tablename__ = "opcua_program_data"

    id = Column(Integer, primary_key=True, index=True)
    opcua_connection_id = Column(Integer, ForeignKey("opcua_connections.id"), nullable=False)

    stator = Column(String, nullable=True)
    tooling = Column(String, nullable=True)
    spool = Column(String, nullable=True)
    winding_program = Column(String, nullable=True)


    # Relationship to the OPCUAConnection table
    opcua_connection = relationship("OPCUAConnection", backref="program_data")

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, index=True)
    hashed_password = Column(String)
    role = Column(String)

    __table_args__ = (
        UniqueConstraint("username", "role", name="uix_username_role"),
    )



class OPCUANodeMapping(Base):
    __tablename__ = "opcua_node_mappings"

    id = Column(Integer, primary_key=True, index=True)

    # 🔗 Foreign key to OPCUAConnection
    opcua_connection_id = Column(
        Integer,
        ForeignKey("opcua_connections.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )

    # 🔹 NodeIds (store EXACT string from browse endpoint)
    stator = Column(String, nullable=True)
    tooling = Column(String, nullable=True)
    spool = Column(String, nullable=True)
    winding_program = Column(String, nullable=True)
    status = Column(String, nullable=True)
    Greece = Column(String, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # 🔁 Relationship (optional but recommended)
    opcua_connection = relationship(
        "OPCUAConnection",
        backref="node_mappings"
    )



class OPCUAOEENodeMapping(Base):
    __tablename__ = "opcua_oee_node_mappings"

    id = Column(Integer, primary_key=True, index=True)

    # 🔗 Foreign key to OPCUAConnection
    opcua_connection_id = Column(
        Integer,
        ForeignKey("opcua_connections.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )

    # 🔹 OPC UA NodeIds (stored as STRING)
    availability = Column(String, nullable=True)
    performance = Column(String, nullable=True)
    quality = Column(String, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # 🔁 Relationship
    opcua_connection = relationship(
        "OPCUAConnection",
        backref="oee_node_mappings"
    )