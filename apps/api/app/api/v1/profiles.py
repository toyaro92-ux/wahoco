from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.auth import get_current_user
from app.core.dependencies import get_db
from app.models.user import User
from app.repositories.community_repository import CommunityRepository
from app.repositories.profile_repository import ProfileRepository
from app.schemas.profile import ProfileCreate, ProfileResponse

router = APIRouter()


@router.post("/", response_model=ProfileResponse)
def create_profile(
    payload: ProfileCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    community = CommunityRepository(db).get_default()
    if not community:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Default community missing")

    existing = ProfileRepository(db).get_by_user_id(str(current_user.id))
    if existing:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Profile already exists")

    profile = ProfileRepository(db).create(
        user_id=str(current_user.id),
        community_id=str(community.id),
        first_name=payload.first_name,
        last_name=payload.last_name,
        display_name=payload.display_name,
        profession=payload.profession,
        city=payload.city,
        state=payload.state,
        country=payload.country,
        profile_completion_percent=40,
    )

    return ProfileResponse(
        id=str(profile.id),
        user_id=str(profile.user_id),
        display_name=profile.display_name,
        profession=profile.profession,
        city=profile.city,
        state=profile.state,
        country=profile.country,
    )


@router.get("/me", response_model=ProfileResponse)
def get_my_profile(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    profile = ProfileRepository(db).get_by_user_id(str(current_user.id))
    if not profile:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile not found")

    return ProfileResponse(
        id=str(profile.id),
        user_id=str(profile.user_id),
        display_name=profile.display_name,
        profession=profile.profession,
        city=profile.city,
        state=profile.state,
        country=profile.country,
    )