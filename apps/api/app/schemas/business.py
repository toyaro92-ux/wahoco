from pydantic import BaseModel, EmailStr


class BusinessCreate(BaseModel):
    name: str
    category_id: str | None = None
    short_description: str
    long_description: str | None = None
    phone_number: str | None = None
    email: EmailStr | None = None
    website_url: str | None = None
    whatsapp_number: str | None = None
    location_text: str | None = None
    city: str | None = None
    state: str | None = None
    zip_code: str | None = None


class BusinessUpdate(BaseModel):
    name: str | None = None
    category_id: str | None = None
    short_description: str | None = None
    long_description: str | None = None
    phone_number: str | None = None
    email: EmailStr | None = None
    website_url: str | None = None
    whatsapp_number: str | None = None
    location_text: str | None = None
    city: str | None = None
    state: str | None = None
    zip_code: str | None = None
    logo_url: str | None = None


class BusinessResponse(BaseModel):
    id: str
    name: str
    slug: str
    short_description: str
    city: str | None = None
    state: str | None = None
    is_verified: bool


class BusinessDetailResponse(BusinessResponse):
    long_description: str | None = None
    phone_number: str | None = None
    email: EmailStr | None = None
    website_url: str | None = None
    whatsapp_number: str | None = None
    location_text: str | None = None
    average_rating: float
    total_reviews: int
    total_views: int
    logo_url: str | None = None
    category_id: str | None = None


class BusinessMediaResponse(BaseModel):
    id: str
    file_url: str
    file_name: str | None = None
    content_type: str | None = None
    alt_text: str | None = None
    sort_order: int