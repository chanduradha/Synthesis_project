#
# from fastapi import APIRouter, Depends, HTTPException
# from sqlalchemy.orm import Session
# from starlette.requests import Request
#
# from Schemas import UserLoginSchema, PasswordUpdateRequest, UserResponse, UserCreate
# from db import get_db
# from models import User
# from utils import verify_password, get_password_hash
#
# router = APIRouter()
#
# @router.post("/login")
# def login(user: UserLoginSchema, request: Request, db: Session = Depends(get_db)):
#     # Step 1: Fetch the exact user matching username and role
#     db_user = db.query(User).filter(
#         User.username == user.username,
#         User.role == user.role
#     ).first()
#
#     # Step 2: Validate user exists with that username+role
#     if not db_user:
#         raise HTTPException(status_code=401, detail="Invalid username or role")
#
#     # Step 3: Validate password for that user
#     if not verify_password(user.password, db_user.hashed_password):
#         raise HTTPException(status_code=401, detail="Invalid password")
#
#     # Step 4: Set session and return success
#     request.session["user_id"] = db_user.id
#     request.session["role"] = db_user.role
#
#     return {
#         "message": "Login successful",
#         "user_id": db_user.id,
#         "role": db_user.role
#     }
#
#
#
# @router.post("/create-user")
# def create_user(user: UserCreate, db: Session = Depends(get_db)):
#     # Check if a user with the same username *and* role already exists
#     existing_user = db.query(User).filter(
#         User.username == user.username,
#         User.role == user.role
#     ).first()
#
#     if existing_user:
#         raise HTTPException(status_code=400, detail=f"Username '{user.username}' already exists for role '{user.role}'")
#
#     new_user = User(
#         username=user.username,
#         hashed_password=get_password_hash(user.password),
#         role=user.role
#     )
#     db.add(new_user)
#     db.commit()
#     db.refresh(new_user)
#
#     return {"message": "User created successfully", "user_id": new_user.id}
#
#
# @router.put("/update-password")
# def update_password(payload: PasswordUpdateRequest, db: Session = Depends(get_db)):
#     user = db.query(User).filter(
#         User.username == payload.username,
#         User.role == payload.role
#     ).first()
#
#     if not user:
#         raise HTTPException(status_code=404, detail="User not found")
#
#     if user.role == "admin":
#         raise HTTPException(status_code=403, detail="Admin password cannot be updated here")
#
#     user.hashed_password = get_password_hash(payload.new_password)
#     db.commit()
#
#     return {"message": "Password updated successfully"}
#
#
# @router.get("/users", response_model=list[UserResponse])
# def get_all_users(db: Session = Depends(get_db)):
#     users = db.query(User).all()
#     return users




# routes/auth.py or your auth router
# routes/login.py (Updated with new endpoints)
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from starlette.requests import Request

from Schemas import UserLoginSchema, PasswordUpdateRequest, UserResponse, UserCreate
from db import get_db
from models import User
from utils import verify_password, get_password_hash

login_router = APIRouter()

@login_router.post("/login")
def login(user: UserLoginSchema, request: Request, db: Session = Depends(get_db)):
    """Login endpoint - sets session cookie"""
    # Step 1: Fetch the exact user matching username and role
    db_user = db.query(User).filter(
        User.username == user.username,
        User.role == user.role
    ).first()

    # Step 2: Validate user exists with that username+role
    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid username or role")

    # Step 3: Validate password for that user
    if not verify_password(user.password, db_user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid password")

    # Step 4: Set session and return success
    request.session["user_id"] = db_user.id
    request.session["role"] = db_user.role
    request.session["username"] = db_user.username

    return {
        "message": "Login successful",
        "user_id": db_user.id,
        "role": db_user.role,
        "username": db_user.username
    }


@login_router.get("/verify-session")
def verify_session(request: Request):
    """✅ NEW: Verify if user has valid session - called on app mount"""
    user_id = request.session.get("user_id")
    role = request.session.get("role")
    username = request.session.get("username")

    if not user_id:
        raise HTTPException(status_code=401, detail="No active session")

    return {
        "authenticated": True,
        "user_id": user_id,
        "role": role,
        "username": username
    }


@login_router.post("/logout")
def logout(request: Request):
    """✅ NEW: Logout endpoint - clears session"""
    request.session.clear()
    return {"message": "Logged out successfully"}


@login_router.post("/create-user")
def create_user(user: UserCreate, db: Session = Depends(get_db)):
    """Create new user"""
    # Check if a user with the same username *and* role already exists
    existing_user = db.query(User).filter(
        User.username == user.username,
        User.role == user.role
    ).first()

    if existing_user:
        raise HTTPException(status_code=400, detail=f"Username '{user.username}' already exists for role '{user.role}'")

    new_user = User(
        username=user.username,
        hashed_password=get_password_hash(user.password),
        role=user.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User created successfully", "user_id": new_user.id}


@login_router.put("/update-password")
def update_password(payload: PasswordUpdateRequest, db: Session = Depends(get_db)):
    """Update user password"""
    user = db.query(User).filter(
        User.username == payload.username,
        User.role == payload.role
    ).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if user.role == "admin":
        raise HTTPException(status_code=403, detail="Admin password cannot be updated here")

    user.hashed_password = get_password_hash(payload.new_password)
    db.commit()

    return {"message": "Password updated successfully"}


@login_router.get("/users", response_model=list[UserResponse])
def get_all_users(db: Session = Depends(get_db)):
    """Get all users"""
    users = db.query(User).all()
    return users