import enum
from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Enum as SAEnum, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from .database import Base


class UserRole(str, enum.Enum):
    ADMIN = "admin"
    ASSET_MANAGER = "asset_manager"
    EMPLOYEE = "employee"


class AssetStatus(str, enum.Enum):
    AVAILABLE = "available"
    ALLOCATED = "allocated"
    MAINTENANCE = "maintenance"
    RETIRED = "retired"


class AssetCondition(str, enum.Enum):
    EXCELLENT = "excellent"
    GOOD = "good"
    FAIR = "fair"
    POOR = "poor"


class AllocationStatus(str, enum.Enum):
    ACTIVE = "active"
    RETURNED = "returned"
    TRANSFERRED = "transferred"


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(SAEnum(UserRole), default=UserRole.EMPLOYEE)
    department = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    allocations = relationship("Allocation", back_populates="allocated_to", foreign_keys="Allocation.allocated_to_id")
    bookings = relationship("ResourceBooking", back_populates="booked_by")


class Asset(Base):
    __tablename__ = "assets"

    id = Column(Integer, primary_key=True, index=True)
    tag = Column(String, unique=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)
    brand = Column(String, nullable=True)
    model = Column(String, nullable=True)
    serial_number = Column(String, nullable=True)
    status = Column(SAEnum(AssetStatus), default=AssetStatus.AVAILABLE)
    condition = Column(SAEnum(AssetCondition), default=AssetCondition.GOOD)
    location = Column(String, nullable=True)
    purchase_date = Column(String, nullable=True)
    purchase_cost = Column(Integer, nullable=True)  # stored in cents
    warranty_expiry = Column(String, nullable=True)
    is_shared = Column(Boolean, default=False)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    allocations = relationship("Allocation", back_populates="asset")
    bookings = relationship("ResourceBooking", back_populates="asset")
    maintenance_records = relationship("MaintenanceRecord", back_populates="asset")


class Allocation(Base):
    __tablename__ = "allocations"

    id = Column(Integer, primary_key=True, index=True)
    asset_id = Column(Integer, ForeignKey("assets.id"), nullable=False)
    allocated_to_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    status = Column(SAEnum(AllocationStatus), default=AllocationStatus.ACTIVE)
    notes = Column(Text, nullable=True)
    allocated_at = Column(DateTime(timezone=True), server_default=func.now())
    returned_at = Column(DateTime(timezone=True), nullable=True)

    asset = relationship("Asset", back_populates="allocations")
    allocated_to = relationship("User", back_populates="allocations", foreign_keys=[allocated_to_id])


class ResourceBooking(Base):
    __tablename__ = "resource_bookings"

    id = Column(Integer, primary_key=True, index=True)
    asset_id = Column(Integer, ForeignKey("assets.id"), nullable=False)
    booked_by_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    start_time = Column(DateTime(timezone=True), nullable=False)
    end_time = Column(DateTime(timezone=True), nullable=False)
    purpose = Column(String, nullable=True)
    status = Column(String, default="Confirmed")
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    asset = relationship("Asset", back_populates="bookings")
    booked_by = relationship("User", back_populates="bookings")


class MaintenanceRecord(Base):
    __tablename__ = "maintenance_records"

    id = Column(Integer, primary_key=True, index=True)
    asset_id = Column(Integer, ForeignKey("assets.id"), nullable=False)
    maintenance_type = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    performed_by = Column(String, nullable=True)
    cost = Column(Integer, nullable=True)
    scheduled_date = Column(String, nullable=True)
    completed_date = Column(String, nullable=True)
    status = Column(String, default="Scheduled")
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    asset = relationship("Asset", back_populates="maintenance_records")
