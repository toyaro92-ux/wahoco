from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlalchemy.orm import Session

from app.core.auth import get_current_user
from app.core.dependencies import get_db
from app.models.user import User
from app.repositories.business_repository import BusinessRepository
from app.repositories.community_repository import CommunityRepository
from app.schemas.business import BusinessCreate, BusinessDetailResponse, BusinessResponse, BusinessUpdate
from app.services.business_service import BusinessService

router = APIRouter()


@router.get("/", response_model=list[BusinessResponse])
def list_businesses(
    limit: int = Query(default=20, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    search: str | None = Query(default=None),
    city: str | None = Query(default=None),
    state: str | None = Query(default=None),
    category_id: str | None = Query(default=None),
    verified_only: bool = Query(default=False),
    db: Session = Depends(get_db),
):
    items = BusinessRepository(db).list(
        limit=limit,
        offset=offset,
        search=search,
        city=city,
        state=state,
        category_id=category_id,
        verified_only=verified_only,
    )
    return [
        BusinessResponse(
            id=str(item.id),
            name=item.name,
            slug=item.slug,
            short_description=item.short_description,
            city=item.city,
            state=item.state,
            is_verified=item.is_verified,
        )
        for item in items
    ]


@router.post("/", response_model=BusinessResponse)
def create_business(
    payload: BusinessCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    service = BusinessService(BusinessRepository(db), CommunityRepository(db))
    try:
        business = service.create_business(current_user, payload)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc

    return BusinessResponse(
        id=str(business.id),
        name=business.name,
        slug=business.slug,
        short_description=business.short_description,
        city=business.city,
        state=business.state,
        is_verified=business.is_verified,
    )


@router.get("/{slug}", response_model=BusinessDetailResponse)
def get_business(slug: str, db: Session = Depends(get_db)):
    item = BusinessRepository(db).get_by_slug(slug)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Business not found")

    return BusinessDetailResponse(
        id=str(item.id),
        name=item.name,
        slug=item.slug,
        short_description=item.short_description,
        long_description=item.long_description,
        phone_number=item.phone_number,
        email=item.email,
        website_url=item.website_url,
        whatsapp_number=item.whatsapp_number,
        location_text=item.location_text,
        city=item.city,
        state=item.state,
        is_verified=item.is_verified,
        average_rating=float(item.average_rating),
        total_reviews=item.total_reviews,
        total_views=item.total_views,
        logo_url=item.logo_url,
        category_id=str(item.category_id) if item.category_id else None,
    )


@router.put("/{business_id}", response_model=BusinessDetailResponse)
def update_business(
    business_id: str,
    payload: BusinessUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    repository = BusinessRepository(db)
    item = repository.get_by_id(business_id)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Business not found")

    service = BusinessService(repository, CommunityRepository(db))
    try:
        item = service.update_business(item, current_user, payload)
    except PermissionError as exc:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=str(exc)) from exc
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc

    return BusinessDetailResponse(
        id=str(item.id),
        name=item.name,
        slug=item.slug,
        short_description=item.short_description,
        long_description=item.long_description,
        phone_number=item.phone_number,
        email=item.email,
        website_url=item.website_url,
        whatsapp_number=item.whatsapp_number,
        location_text=item.location_text,
        city=item.city,
        state=item.state,
        is_verified=item.is_verified,
        average_rating=float(item.average_rating),
        total_reviews=item.total_reviews,
        total_views=item.total_views,
        logo_url=item.logo_url,
        category_id=str(item.category_id) if item.category_id else None,
    )


@router.delete("/{business_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_business(
    business_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    repository = BusinessRepository(db)
    item = repository.get_by_id(business_id)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Business not found")

    service = BusinessService(repository, CommunityRepository(db))
    try:
        service.delete_business(item, current_user)
    except PermissionError as exc:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=str(exc)) from exc

    return Response(status_code=status.HTTP_204_NO_CONTENT)