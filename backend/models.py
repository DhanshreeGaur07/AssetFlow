import enum
from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Enum, DateTime
from sqlalchemy.orm import relationship

from database import Base

class UserRole(str, enum.Enum):
    ADMIN = "admin"
    ASSET_MANAGER = "asset_manager"
    EMPLOYEE = "employee"

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(Enum(UserRole), default=UserRole.EMPLOYEE)

    allocations = relationship("Allocation", back_populates="allocated_to")
    bookings = relationship("ResourceBooking", back_populates="booked_by")

class AssetStatus(str, enum.Enum):
    AVAILABLE = "Available"
    ALLOCATED = "Allocated"
    MAINTENANCE = "Maintenance"
    BLOCKED = "Blocked"

class Asset(Base):
    __tablename__ = "assets"

    id = Column(Integer, primary_key=True, index=True)
    tag = Column(String, unique=True, index=True)
    name = Column(String, nullable=True)
    category = Column(String, nullable=True)
    status = Column(Enum(AssetStatus), default=AssetStatus.AVAILABLE)
    is_shared = Column(Boolean, default=False)

    allocations = relationship("Allocation", back_populates="asset")
    bookings = relationship("ResourceBooking", back_populates="asset")

class AllocationStatus(str, enum.Enum):
    ACTIVE = "Active"
    RETURNED = "Returned"

class Allocation(Base):
    __tablename__ = "allocations"

    id = Column(Integer, primary_key=True, index=True)
    asset_id = Column(Integer, ForeignKey("assets.id"))
    allocated_to_id = Column(Integer, ForeignKey("users.id"))
    status = Column(Enum(AllocationStatus), default=AllocationStatus.ACTIVE)

    asset = relationship("Asset", back_populates="allocations")
    allocated_to = relationship("User", back_populates="allocations")

class ResourceBooking(Base):
    __tablename__ = "resource_bookings"

    id = Column(Integer, primary_key=True, index=True)
    asset_id = Column(Integer, ForeignKey("assets.id"))
    booked_by_id = Column(Integer, ForeignKey("users.id"))
    start_time = Column(DateTime)
    end_time = Column(DateTime)
    status = Column(String, default="Confirmed")

    asset = relationship("Asset", back_populates="bookings")
    booked_by = relationship("User", back_populates="bookings")
