import uuid
import enum
from sqlalchemy import Column, String, ForeignKey, DateTime, Boolean, text, Enum, Integer
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base

class RoleEnum(str, enum.Enum):
    admin = "admin"
    dept_head = "dept_head"
    technician = "technician"
    employee = "employee"

class StatusEnum(str, enum.Enum):
    active = "active"
    inactive = "inactive"

class AssetStatusEnum(str, enum.Enum):
    available = "available"
    allocated = "allocated"
    booked = "booked"
    maintenance = "maintenance"
    audit_missing = "audit_missing"
    audit_damaged = "audit_damaged"
    retired = "retired"

class AllocationStatusEnum(str, enum.Enum):
    active = "active"
    returned = "returned"
    transferred = "transferred"

class TransferStatusEnum(str, enum.Enum):
    pending = "pending"
    approved = "approved"
    rejected = "rejected"

class ResourceTypeEnum(str, enum.Enum):
    room = "room"
    vehicle = "vehicle"
    equipment = "equipment"

class BookingStatusEnum(str, enum.Enum):
    confirmed = "confirmed"
    cancelled = "cancelled"

class MaintenancePriorityEnum(str, enum.Enum):
    low = "low"
    medium = "medium"
    high = "high"

class MaintenanceStatusEnum(str, enum.Enum):
    pending = "pending"
    approved = "approved"
    technician_assigned = "technician_assigned"
    in_progress = "in_progress"
    resolved = "resolved"

class AuditCycleStatusEnum(str, enum.Enum):
    open = "open"
    closed = "closed"

class AuditItemStatusEnum(str, enum.Enum):
    pending = "pending"
    verified = "verified"
    missing = "missing"
    damaged = "damaged"

class NotificationTypeEnum(str, enum.Enum):
    allocation = "allocation"
    transfer = "transfer"
    booking = "booking"
    maintenance = "maintenance"
    audit = "audit"
    overdue = "overdue"

class User(Base):
    __tablename__ = "users"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False, index=True)
    password_hash = Column(String, nullable=False)
    role = Column(Enum(RoleEnum), nullable=False)
    department_id = Column(UUID(as_uuid=True), ForeignKey("departments.id"), nullable=True)
    status = Column(Enum(StatusEnum), nullable=False, default=StatusEnum.active)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

class Department(Base):
    __tablename__ = "departments"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String, nullable=False)
    head_user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    parent_department_id = Column(UUID(as_uuid=True), ForeignKey("departments.id"), nullable=True)
    status = Column(Enum(StatusEnum), nullable=False, default=StatusEnum.active)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

class Category(Base):
    __tablename__ = "categories"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String, nullable=False)
    parent_category_id = Column(UUID(as_uuid=True), ForeignKey("categories.id"), nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

class Asset(Base):
    __tablename__ = "assets"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    tag = Column(String, unique=True, nullable=False, index=True)
    name = Column(String, nullable=False)
    category_id = Column(UUID(as_uuid=True), ForeignKey("categories.id"), nullable=False)
    department_id = Column(UUID(as_uuid=True), ForeignKey("departments.id"), nullable=True, index=True)
    status = Column(Enum(AssetStatusEnum), nullable=False, default=AssetStatusEnum.available, index=True)
    location = Column(String, nullable=False)
    purchase_date = Column(DateTime(timezone=True), nullable=True)
    warranty_expiry = Column(DateTime(timezone=True), nullable=True)
    created_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

class Allocation(Base):
    __tablename__ = "allocations"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    asset_id = Column(UUID(as_uuid=True), ForeignKey("assets.id"), nullable=False)
    employee_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    allocated_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    allocated_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    returned_at = Column(DateTime(timezone=True), nullable=True)
    return_condition = Column(String, nullable=True)
    status = Column(Enum(AllocationStatusEnum), nullable=False, default=AllocationStatusEnum.active)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

class TransferRequest(Base):
    __tablename__ = "transfer_requests"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    asset_id = Column(UUID(as_uuid=True), ForeignKey("assets.id"), nullable=False)
    from_employee_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    to_employee_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    reason = Column(String, nullable=False)
    status = Column(Enum(TransferStatusEnum), nullable=False, default=TransferStatusEnum.pending)
    requested_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    decided_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    decided_at = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

class Resource(Base):
    __tablename__ = "resources"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String, nullable=False)
    type = Column(Enum(ResourceTypeEnum), nullable=False)
    location = Column(String, nullable=False)
    capacity = Column(Integer, nullable=True)
    status = Column(Enum(StatusEnum), nullable=False, default=StatusEnum.active)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

class Booking(Base):
    __tablename__ = "bookings"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    resource_id = Column(UUID(as_uuid=True), ForeignKey("resources.id"), nullable=False)
    booked_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    start_time = Column(DateTime(timezone=True), nullable=False)
    end_time = Column(DateTime(timezone=True), nullable=False)
    purpose = Column(String, nullable=False)
    status = Column(Enum(BookingStatusEnum), nullable=False, default=BookingStatusEnum.confirmed)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

class MaintenanceTicket(Base):
    __tablename__ = "maintenance_tickets"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    asset_id = Column(UUID(as_uuid=True), ForeignKey("assets.id"), nullable=False)
    raised_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    issue_description = Column(String, nullable=False)
    priority = Column(Enum(MaintenancePriorityEnum), nullable=False)
    status = Column(Enum(MaintenanceStatusEnum), nullable=False, default=MaintenanceStatusEnum.pending)
    technician_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    approved_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    resolved_at = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

class AuditCycle(Base):
    __tablename__ = "audit_cycles"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    department_id = Column(UUID(as_uuid=True), ForeignKey("departments.id"), nullable=False)
    title = Column(String, nullable=False)
    start_date = Column(DateTime(timezone=True), nullable=False)
    end_date = Column(DateTime(timezone=True), nullable=False)
    status = Column(Enum(AuditCycleStatusEnum), nullable=False, default=AuditCycleStatusEnum.open)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

class AuditCycleAuditor(Base):
    __tablename__ = "audit_cycle_auditors"
    audit_cycle_id = Column(UUID(as_uuid=True), ForeignKey("audit_cycles.id"), primary_key=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), primary_key=True)

class AuditItem(Base):
    __tablename__ = "audit_items"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    audit_cycle_id = Column(UUID(as_uuid=True), ForeignKey("audit_cycles.id"), nullable=False)
    asset_id = Column(UUID(as_uuid=True), ForeignKey("assets.id"), nullable=False)
    expected_location = Column(String, nullable=False)
    actual_location = Column(String, nullable=True)
    verification_status = Column(Enum(AuditItemStatusEnum), nullable=False, default=AuditItemStatusEnum.pending)
    verified_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    verified_at = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

class Notification(Base):
    __tablename__ = "notifications"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    type = Column(Enum(NotificationTypeEnum), nullable=False)
    message = Column(String, nullable=False)
    entity_type = Column(String, nullable=False)
    entity_id = Column(String, nullable=False)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

class ActivityLog(Base):
    __tablename__ = "activity_logs"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    actor_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    action = Column(String, nullable=False)
    entity_type = Column(String, nullable=False)
    entity_id = Column(String, nullable=False)
    metadata_json = Column(JSONB, nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)

class RefreshToken(Base):
    __tablename__ = "refresh_tokens"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    token_hash = Column(String, nullable=False)
    expires_at = Column(DateTime(timezone=True), nullable=False)
    revoked_at = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)

# Ensure users can relate to departments correctly
User.department = relationship("Department", foreign_keys=[User.department_id])
Department.head_user = relationship("User", foreign_keys=[Department.head_user_id])
