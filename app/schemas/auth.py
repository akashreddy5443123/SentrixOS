from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class SignupRequest(BaseModel):
    email: str
    password: str
    role: Optional[str] = "employee"
    name: Optional[str] = None
    fullName: Optional[str] = None

class LoginRequest(BaseModel):
    email: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: str
    role: str
    email: str
    name: Optional[str] = None

class UserResponse(BaseModel):
    id: str
    email: str
    role: str
    created_at: datetime

    class Config:
        from_attributes = True
