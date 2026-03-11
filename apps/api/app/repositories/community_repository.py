from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.community import Community


class CommunityRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def get_by_slug(self, slug: str) -> Community | None:
        return self.db.scalar(select(Community).where(Community.slug == slug))

    def get_default(self) -> Community | None:
        return self.db.scalar(select(Community).where(Community.slug == "harambee-dmv"))