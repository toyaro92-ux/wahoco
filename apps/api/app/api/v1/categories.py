from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.core.dependencies import get_db
from app.repositories.category_repository import CategoryRepository
from app.schemas.category import CategoryResponse

router = APIRouter()


@router.get("/", response_model=list[CategoryResponse])
def list_categories(
    category_type: str = Query(..., min_length=1),
    db: Session = Depends(get_db),
):
    items = CategoryRepository(db).list_by_type(category_type)
    return [
        CategoryResponse(
            id=str(item.id),
            name=item.name,
            slug=item.slug,
            category_type=item.category_type,
        )
        for item in items
    ]