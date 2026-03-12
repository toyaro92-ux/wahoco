from app.core.security import create_access_token, hash_password, verify_password
from app.repositories.user_repository import UserRepository


class AuthService:
    def __init__(self, user_repository: UserRepository) -> None:
        self.user_repository = user_repository

    def register(self, email: str, password: str):
        existing = self.user_repository.get_by_email(email)
        if existing:
            raise ValueError("User already exists")
        password_hash = hash_password(password)
        return self.user_repository.create(email=email, password_hash=password_hash)

    def login(self, email: str, password: str) -> dict[str, str]:
        user = self.user_repository.get_by_email(email)
        if not user or not user.password_hash:
            raise ValueError("Invalid credentials")
        if not verify_password(password, user.password_hash):
            raise ValueError("Invalid credentials")

        role = "member"
        if user.roles:
            first_role = user.roles[0].role.name if user.roles[0].role else None
            if first_role:
                role = first_role

        token = create_access_token(str(user.id))

        return {
            "access_token": token,
            "token_type": "bearer",
            "role": role,
        }