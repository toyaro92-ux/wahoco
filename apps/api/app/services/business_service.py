import re
from uuid import UUID

from app.models.business import Business
from app.models.user import User
from app.repositories.business_repository import BusinessRepository
from app.repositories.community_repository import CommunityRepository


class BusinessService:
    def __init__(
        self,
        business_repository: BusinessRepository,
        community_repository: CommunityRepository,
    ) -> None:
        self.business_repository = business_repository
        self.community_repository = community_repository

    def _slugify(self, value: str) -> str:
        slug = re.sub(r"[^a-zA-Z0-9]+", "-", value.strip().lower()).strip("-")
        return slug

    def _assert_owner(self, business: Business, current_user: User) -> None:
        if str(business.owner_user_id) != str(current_user.id):
            raise PermissionError("You do not own this business")

    def create_business(self, current_user: User, payload) -> Business:
        UUID(str(current_user.id))
        community = self.community_repository.get_default()
        if not community:
            raise ValueError("Default community missing")

        slug = self._slugify(payload.name)
        existing = self.business_repository.get_by_slug(slug)
        if existing:
            raise ValueError("Business slug already exists")

        return self.business_repository.create(
            owner_user_id=str(current_user.id),
            community_id=str(community.id),
            category_id=payload.category_id,
            name=payload.name,
            slug=slug,
            short_description=payload.short_description,
            long_description=payload.long_description,
            phone_number=payload.phone_number,
            email=payload.email,
            website_url=payload.website_url,
            whatsapp_number=payload.whatsapp_number,
            location_text=payload.location_text,
            city=payload.city,
            state=payload.state,
            zip_code=payload.zip_code,
        )

    def update_business(self, business: Business, current_user: User, payload) -> Business:
        self._assert_owner(business, current_user)
        data = payload.model_dump(exclude_unset=True)

        if "name" in data and data["name"]:
            new_slug = self._slugify(data["name"])
            existing = self.business_repository.get_by_slug(new_slug)
            if existing and str(existing.id) != str(business.id):
                raise ValueError("Business slug already exists")
            data["slug"] = new_slug

        return self.business_repository.update(business, **data)

    def delete_business(self, business: Business, current_user: User) -> None:
        self._assert_owner(business, current_user)
        self.business_repository.delete(business)