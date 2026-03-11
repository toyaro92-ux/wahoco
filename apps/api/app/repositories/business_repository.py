from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from app.models.business import Business


class BusinessRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def list(
        self,
        *,
        limit: int = 20,
        offset: int = 0,
        search: str | None = None,
        city: str | None = None,
        state: str | None = None,
        category_id: str | None = None,
        verified_only: bool = False,
    ) -> list[Business]:
        query = select(Business)

        if search:
            like = f"%{search}%"
            query = query.where(
                or_(
                    Business.name.ilike(like),
                    Business.short_description.ilike(like),
                    Business.long_description.ilike(like),
                    Business.city.ilike(like),
                    Business.state.ilike(like),
                )
            )
        if city:
            query = query.where(Business.city.ilike(city))
        if state:
            query = query.where(Business.state.ilike(state))
        if category_id:
            query = query.where(Business.category_id == category_id)
        if verified_only:
            query = query.where(Business.is_verified.is_(True))

        query = query.order_by(Business.created_at.desc()).limit(limit).offset(offset)
        return list(self.db.scalars(query).all())

    def get_by_slug(self, slug: str) -> Business | None:
        return self.db.scalar(select(Business).where(Business.slug == slug))

    def get_by_id(self, business_id: str) -> Business | None:
        return self.db.get(Business, business_id)

    def create(self, **kwargs) -> Business:
        business = Business(**kwargs)
        self.db.add(business)
        self.db.commit()
        self.db.refresh(business)
        return business

    def update(self, business: Business, **kwargs) -> Business:
        for key, value in kwargs.items():
            setattr(business, key, value)
        self.db.add(business)
        self.db.commit()
        self.db.refresh(business)
        return business

    def delete(self, business: Business) -> None:
        self.db.delete(business)
        self.db.commit()