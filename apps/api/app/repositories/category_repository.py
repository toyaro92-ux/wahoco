from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.taxonomy import Category


class CategoryRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def list_all(self) -> list[Category]:
        stmt = select(Category).order_by(Category.name)
        return list(self.db.scalars(stmt).all())

    def list_by_type(self, category_type: str) -> list[Category]:
        stmt = (
            select(Category)
            .where(Category.category_type == category_type)
            .order_by(Category.name)
        )
        return list(self.db.scalars(stmt).all())