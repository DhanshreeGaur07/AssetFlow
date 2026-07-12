from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Float, DateTime, Text, Enum
from sqlalchemy.orm import relationship
import enum
from datetime import datetime

from .database import Base

class UserRole(str, enum.Enum):
    ADMIN = "Admin"
    ASSET_MANAGER = "Asset Manager"
    DEPARTMENT_HEAD = "Department Head"
    EMPLOYEE = "Employee"

class AssetStatus(str, enum.Enum):
    AVAILABLE = "Available"
    ALLOCATED = "Allocated"
    RESERVED = "Reserved"
    UNDER_MAINTENANCE = "Under Maintenance"
    LOST = "Lost"
    RETIRED = "Retired"
    DISPOSED = "Disposed"

class AllocationStatus(str, enum.Enum):
    ACTIVE = "Active"
    RETURNED = "Returned"
    OVERDUE = "Overdue"

class Department(Base):
    __tablename__ = "departments"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    head_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    parent_id = Column(Integer, ForeignKey("departments.id"), nullable=True)
    is_active = Column(Boolean, default=True)

    users = relationship("User", back_populates="department", foreign_keys="[User.department_id]")
    head = relationship("User", foreign_keys=[head_id])

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String, default=UserRole.EMPLOYEE)
    department_id = Column(Integer, ForeignKey("departments.id"), nullable=True)
    is_active = Column(Boolean, default=True)

    department = relationship("Department", back_populates="users", foreign_keys=[department_id])

class AssetCategory(Base):
    __tablename__ = "asset_categories"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)

class Asset(Base):
    __tablename__ = "assets"

    id = Column(Integer, primary_key=True, index=True)
    tag = Column(String, unique=True, index=True) # e.g. AF-0001
    name = Column(String, index=True)
    category_id = Column(Integer, ForeignKey("asset_categories.id"))
    serial_number = Column(String, nullable=True)
    acquisition_date = Column(DateTime, nullable=True)
    acquisition_cost = Column(Float, nullable=True)
    condition = Column(String, nullable=True)
    location = Column(String, nullable=True)
    is_shared = Column(Boolean, default=False)
    status = Column(String, default=AssetStatus.AVAILABLE)

    category = relationship("AssetCategory")

class Allocation(Base):
    __tablename__ = "allocations"

    id = Column(Integer, primary_key=True, index=True)
    asset_id = Column(Integer, ForeignKey("assets.id"))
    allocated_to_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    department_id = Column(Integer, ForeignKey("departments.id"), nullable=True)
    expected_return_date = Column(DateTime, nullable=True)
    return_date = Column(DateTime, nullable=True)
    status = Column(String, default=AllocationStatus.ACTIVE)
    notes = Column(Text, nullable=True)

    asset = relationship("Asset")
    allocated_to = relationship("User", foreign_keys=[allocated_to_id])
    department = relationship("Department", foreign_keys=[department_id])

class ResourceBooking(Base):
    __tablename__ = "resource_bookings"

    id = Column(Integer, primary_key=True, index=True)
    asset_id = Column(Integer, ForeignKey("assets.id"))
    booked_by_id = Column(Integer, ForeignKey("users.id"))
    start_time = Column(DateTime)
    end_time = Column(DateTime)
    status = Column(String, default="Upcoming") # Upcoming, Ongoing, Completed, Cancelled

    asset = relationship("Asset")
    booked_by = relationship("User")

class MaintenanceRequest(Base):
    __tablename__ = "maintenance_requests"

    id = Column(Integer, primary_key=True, index=True)
    asset_id = Column(Integer, ForeignKey("assets.id"))
    requested_by_id = Column(Integer, ForeignKey("users.id"))
    issue_description = Column(Text)
    priority = Column(String)
    status = Column(String, default="Pending") # Pending, Approved, Rejected, In Progress, Resolved
    created_at = Column(DateTime, default=datetime.utcnow)

    asset = relationship("Asset")
    requested_by = relationship("User")

class AuditCycle(Base):
    __tablename__ = "audit_cycles"

    id = Column(Integer, primary_key=True, index=True)
    scope = Column(String) # Department or Location
    start_date = Column(DateTime)
    end_date = Column(DateTime)
    status = Column(String, default="Open") # Open, Closed

class AuditItem(Base):
    __tablename__ = "audit_items"

    id = Column(Integer, primary_key=True, index=True)
    audit_cycle_id = Column(Integer, ForeignKey("audit_cycles.id"))
    asset_id = Column(Integer, ForeignKey("assets.id"))
    status = Column(String) # Verified, Missing, Damaged

    audit_cycle = relationship("AuditCycle")
    asset = relationship("Asset")
