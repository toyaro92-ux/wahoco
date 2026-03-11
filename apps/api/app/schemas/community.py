from pydantic import BaseModel


class CommunityResponse(BaseModel):
    id: str
    name: str
    slug: str