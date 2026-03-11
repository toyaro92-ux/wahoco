from pydantic import BaseModel


class ProfileCreate(BaseModel):
    first_name: str
    last_name: str
    display_name: str
    profession: str | None = None
    city: str | None = None
    state: str | None = None
    country: str | None = None


class ProfileUpdate(BaseModel):
    bio: str | None = None
    profession: str | None = None
    city: str | None = None
    state: str | None = None
    country: str | None = None
    whatsapp_number: str | None = None


class ProfileResponse(BaseModel):
    id: str
    user_id: str
    display_name: str
    profession: str | None = None
    city: str | None = None
    state: str | None = None
    country: str | None = None