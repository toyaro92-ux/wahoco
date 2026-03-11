from fastapi import HTTPException, status

from app.models.enums import UserStatus
from app.models.user import User


def require_active_user(user: User) -> None:
    if user.status not in {UserStatus.ACTIVE, UserStatus.PENDING}:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Inactive user")