from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.core.auth import get_current_user
from app.core.dependencies import get_db
from app.core.storage import save_upload_file
from app.models.user import User
from app.repositories.business_media_repository import BusinessMediaRepository
from app.repositories.business_repository import BusinessRepository
from app.schemas.business import BusinessMediaResponse

router = APIRouter()

ALLOWED_CONTENT_TYPES = {"image/jpeg", "image/png", "image/webp"}
MAX_FILE_SIZE = 5 * 1024 * 1024


@router.post("/{business_id}/media", response_model=BusinessMediaResponse)
async def upload_business_media(
    business_id: str,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    business = BusinessRepository(db).get_by_id(business_id)
    if not business:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Business not found")
    if str(business.owner_user_id) != str(current_user.id):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="You do not own this business")
    if file.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Unsupported file type")

    content = await file.read()
    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="File too large")

    file_url = save_upload_file(file.filename or "upload.bin", content)
    item = BusinessMediaRepository(db).create(
        business_id=business_id,
        file_url=file_url,
        file_name=file.filename,
        content_type=file.content_type,
        alt_text=None,
        sort_order=0,
    )

    return BusinessMediaResponse(
        id=str(item.id),
        file_url=item.file_url,
        file_name=item.file_name,
        content_type=item.content_type,
        alt_text=item.alt_text,
        sort_order=item.sort_order,
    )