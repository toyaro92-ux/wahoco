from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.taxonomy import Category


class CategoryRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def list_by_type(self, category_type: str) -> list[Category]:
        query = (
            select(Category)
            .where(Category.category_type == category_type, Category.is_active.is_(True))
            .order_by(Category.name.asc())
        )
        return list(self.db.scalars(query).all())

    def get_by_slug(self, slug: str) -> Category | None:
        return self.db.scalar(select(Category).where(Category.slug == slug))