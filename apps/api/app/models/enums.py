from enum import Enum


class UserStatus(str, Enum):
    ACTIVE = "active"
    PENDING = "pending"
    SUSPENDED = "suspended"
    DELETED = "deleted"


class MembershipStatus(str, Enum):
    ACTIVE = "active"
    INVITED = "invited"
    PENDING = "pending"
    SUSPENDED = "suspended"