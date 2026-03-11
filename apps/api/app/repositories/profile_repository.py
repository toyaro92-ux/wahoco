from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.profile import Profile


class ProfileRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def get_by_user_id(self, user_id: str) -> Profile | None:
        return self.db.scalar(select(Profile).where(Profile.user_id == user_id))

    def create(self, **kwargs) -> Profile:
        profile = Profile(**kwargs)
        self.db.add(profile)
        self.db.commit()
        self.db.refresh(profile)
        return profile