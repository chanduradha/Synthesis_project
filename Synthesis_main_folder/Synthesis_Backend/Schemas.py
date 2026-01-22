# from pydantic import BaseModel
#
#
# class UserLoginSchema(BaseModel):
#     username: str
#     password: str
#     role: str
#
# class PasswordUpdateRequest(BaseModel):
#     username: str
#     role: str
#     new_password: str
#
#
#
# class UserResponse(BaseModel):
#     id: int
#     username: str
#     role: str
#
#     class Config:
#         orm_mode = True
#
# class UserCreate(BaseModel):
#     username: str
#     password: str
#     role: str  # still required, you can send 'admin' from frontend






from typing import Optional

from pydantic import BaseModel


class UserLoginSchema(BaseModel):
    username: str
    password: str
    role: str

class PasswordUpdateRequest(BaseModel):
    username: str
    role: str
    new_password: str



class UserResponse(BaseModel):
    id: int
    username: str
    role: str

    class Config:
        orm_mode = True

class UserCreate(BaseModel):
    username: str
    password: str
    role: str  # still required, you can send 'admin' from frontend



class OPCUANodeMappingCreate(BaseModel):
    opcua_connection_id: int
    stator: Optional[str] = None
    tooling: Optional[str] = None
    spool: Optional[str] = None
    winding_program: Optional[str] = None
    status: Optional[str] = None
    Greece: Optional[str] = None



class OPCUAOEENodeMappingCreate(BaseModel):
    opcua_connection_id: int
    availability: Optional[str] = None
    performance: Optional[str] = None
    quality: Optional[str] = None

