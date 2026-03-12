from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.core.dependencies import get_db
from app.repositories.category_repository import CategoryRepository
from app.schemas.category import CategoryResponse

router = APIRouter()


@router.get("/", response_model=list[CategoryResponse])
def list_categories(
    category_type: str | None = Query(None, min_length=1),
    db: Session = Depends(get_db),
):
    repo = CategoryRepository(db)

    if category_type:
        items = repo.list_by_type(category_type)
    else:
        items = repo.list_all()

    return [
        CategoryResponse(
            id=str(item.id),
            name=item.name,
            slug=item.slug,
            category_type=item.category_type,
        )
        for item in items
    ]