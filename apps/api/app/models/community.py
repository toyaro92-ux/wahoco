from sqlalchemy import Boolean, Enum, ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import BaseModel
from app.models.enums import MembershipStatus


class Community(BaseModel):
    __tablename__ = "communities"

    name: Mapped[str] = mapped_column(String(150), unique=True)
    slug: Mapped[str] = mapped_column(String(150), unique=True, index=True)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    region: Mapped[str | None] = mapped_column(String(150), nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

    memberships = relationship("CommunityMembership", back_populates="community")
    profiles = relationship("Profile", back_populates="community")


class CommunityMembership(BaseModel):
    __tablename__ = "community_memberships"

    community_id: Mapped[str] = mapped_column(ForeignKey("communities.id", ondelete="CASCADE"))
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    membership_type: Mapped[str] = mapped_column(String(50), default="member")
    status: Mapped[MembershipStatus] = mapped_column(
        Enum(
            MembershipStatus,
            name="membershipstatus",
            values_callable=lambda enum_cls: [e.value for e in enum_cls],
        ),
        default=MembershipStatus.PENDING,
    )

    community = relationship("Community", back_populates="memberships")
    user = relationship("User", back_populates="community_memberships")