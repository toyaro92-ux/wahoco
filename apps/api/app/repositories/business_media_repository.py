from sqlalchemy.orm import Session

from app.models.business import BusinessMedia


class BusinessMediaRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def create(self, **kwargs) -> BusinessMedia:
        item = BusinessMedia(**kwargs)
        self.db.add(item)
        self.db.commit()
        self.db.refresh(item)
        return item