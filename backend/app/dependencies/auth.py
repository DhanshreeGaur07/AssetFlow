from fastapi import Depends, Request
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List, Optional
import uuid

from app.core.database import get_db
from app.core.security import SECRET_KEY, ALGORITHM
from app.core.errors import AuthorizationError, ForbiddenError
from app.models.domain import User, RoleEnum, StatusEnum

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/v1/auth/login")

async def get_current_user(
    token: str = Depends(oauth2_scheme),
    session: AsyncSession = Depends(get_db)
) -> User:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise AuthorizationError("Could not validate credentials")
    except JWTError:
        raise AuthorizationError("Could not validate credentials")
    
    result = await session.execute(select(User).where(User.id == uuid.UUID(user_id)))
    user = result.scalar_one_or_none()
    
    if user is None:
        raise AuthorizationError("User not found")
    if user.status != StatusEnum.active:
        raise AuthorizationError("Inactive user")
        
    return user

def require_roles(allowed_roles: List[RoleEnum]):
    def role_checker(current_user: User = Depends(get_current_user)):
        if current_user.role not in allowed_roles:
            raise ForbiddenError(f"Role {current_user.role} not permitted for this action")
        return current_user
    return role_checker

def scope_to_department(current_user: User = Depends(get_current_user)) -> Optional[uuid.UUID]:
    """
    If the user is a dept_head, injects their department_id to filter repos.
    If admin, returns None (no scope limitation).
    """
    if current_user.role == RoleEnum.admin:
        return None
    elif current_user.role == RoleEnum.dept_head:
        if not current_user.department_id:
            raise ForbiddenError("Department head has no assigned department")
        return current_user.department_id
    else:
        # For technicians or employees interacting with scoped resources
        return current_user.department_id
