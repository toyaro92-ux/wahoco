from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.models.enums import UserStatus
from app.models.role import Role
from app.models.user import User, UserRole


class UserRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def get_by_id(self, user_id: str) -> User | None:
        return self.db.scalar(
            select(User)
            .options(selectinload(User.roles).selectinload(UserRole.role))
            .where(User.id == user_id)
        )

    def get_by_email(self, email: str) -> User | None:
        return self.db.scalar(
            select(User)
            .options(selectinload(User.roles).selectinload(UserRole.role))
            .where(User.email == email)
        )

    def create(self, *, email: str, password_hash: str) -> User:
        user = User(
            email=email,
            password_hash=password_hash,
            auth_provider="local",
            status=UserStatus.PENDING,
        )
        self.db.add(user)
        self.db.flush()

        member_role = self.db.scalar(select(Role).where(Role.name == "member"))
        if member_role is None:
            self.db.rollback()
            raise ValueError("Default role 'member' not found")

        self.db.add(UserRole(user_id=user.id, role_id=member_role.id))
        self.db.commit()
        self.db.refresh(user)
        return self.get_by_id(user.id)