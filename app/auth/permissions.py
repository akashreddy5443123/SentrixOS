from typing import Callable
from fastapi import Depends, HTTPException, status
from app.auth.security import get_current_user
from app.models.user import User

def require_role(*allowed_roles: str) -> Callable:
    """
    Returns a FastAPI dependency that 403s unless current_user.role is in allowed_roles.
    Used as dependencies=[Depends(require_role("manager", "founder"))] on any route that needs role enforcement.
    """
    normalized_allowed = [r.strip().lower() for r in allowed_roles]

    def role_checker(current_user: User = Depends(get_current_user)) -> User:
        user_role = (current_user.role or "").strip().lower()
        if user_role not in normalized_allowed:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Access denied. Role '{current_user.role}' not authorized. Required: {list(allowed_roles)}"
            )
        return current_user

    return role_checker
