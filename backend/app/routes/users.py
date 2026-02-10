from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.services.users import create_user, get_user_by_email, get_user_by_username, get_all_users, get_user_by_id, update_user, delete_user
from app.schemas.users import UserCreate, UserResponse, UserUpdate
from app.config.database import get_db

router = APIRouter()

@router.post("/users", response_model=UserResponse)
async def create(user: UserCreate, db: Session = Depends(get_db)):
    user_by_email = get_user_by_email(db, user.email)
    if user_by_email:
        raise HTTPException(status_code=400, detail="Email already registered")
    user_by_username = get_user_by_username(db, user.username)
    if user_by_username:
        raise HTTPException(status_code=400, detail="Username already registered")
    try:
        return create_user(db, user)
    except Exception as e:
        raise HTTPException(status_code=500, detail="Error interno del servidor")

@router.get("/users", response_model=list[UserResponse])
async def get_users(db: Session = Depends(get_db), skip: int = 0, limit: int = 10):
    return get_all_users(db, skip, limit)

@router.get("/users/{user_id}", response_model=UserResponse)
async def get_user(user_id: int, db: Session = Depends(get_db)):
    user = get_user_by_id(db, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

@router.put("/users/{user_id}", response_model= UserResponse)
async def update(user_id: int, user: UserUpdate, db:Session = Depends(get_db)):
    update = update_user(db, user_id, user)
    if not update:
        raise HTTPException(status_code=404, detail="User not found")
    return update

@router.delete("/users/{user_id}", response_model=UserResponse)
async def delete(user_id: int, db: Session = Depends(get_db)):
    delete = delete_user(db, user_id)
    if not delete:
        raise HTTPException(status_code=404, detail="User not found")
    return delete