from sqlalchemy import select

from app.core.database import SessionLocal
from app.models import Category, Community, Role

ROLES = [
    ("member", "Regular community member"),
    ("vendor", "Business owner or service provider"),
    ("moderator", "Community moderator"),
    ("admin", "Platform administrator"),
    ("super_admin", "Platform super administrator"),
]

CATEGORIES = [
    ("Mechanics", "mechanics", "business"),
    ("Catering", "catering", "business"),
    ("Decoration", "decoration", "business"),
    ("Photography", "photography", "business"),
    ("Transportation", "transportation", "business"),
    ("Legal", "legal", "business"),
]


def seed_roles() -> None:
    with SessionLocal() as db:
        for name, description in ROLES:
            existing = db.scalar(select(Role).where(Role.name == name))
            if not existing:
                db.add(Role(name=name, description=description))
        db.commit()


def seed_community() -> None:
    with SessionLocal() as db:
        existing = db.scalar(select(Community).where(Community.slug == "harambee-dmv"))
        if not existing:
            db.add(
                Community(
                    name="Harambee DMV",
                    slug="harambee-dmv",
                    description="Community hub for Kenyans across the DMV",
                    region="DMV",
                    is_active=True,
                )
            )
        db.commit()


def seed_categories() -> None:
    with SessionLocal() as db:
        for name, slug, category_type in CATEGORIES:
            existing = db.scalar(select(Category).where(Category.slug == slug))
            if not existing:
                db.add(
                    Category(
                        name=name,
                        slug=slug,
                        category_type=category_type,
                        is_active=True,
                    )
                )
        db.commit()


def main() -> None:
    seed_roles()
    seed_community()
    seed_categories()
    print("Seed completed")


if __name__ == "__main__":
    main()