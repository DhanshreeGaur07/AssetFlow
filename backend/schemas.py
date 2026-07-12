from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
from .models import UserRole, AssetStatus, AssetCondition, AllocationStatus


# ─── User Schemas ──────────────────────────────────────────────────────────────

class UserCreate(BaseModel):
    name: str
    email: str
    password: str
    department: Optional[str] = None


class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    role: UserRole
    department: Optional[str] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# ─── Asset Schemas ─────────────────────────────────────────────────────────────

class AssetCreate(BaseModel):
    name: str
    category: str
    brand: Optional[str] = None
    model: Optional[str] = None
    serial_number: Optional[str] = None
    status: Optional[AssetStatus] = AssetStatus.AVAILABLE
    condition: Optional[AssetCondition] = AssetCondition.GOOD
    location: Optional[str] = None
    purchase_date: Optional[str] = None
    purchase_cost: Optional[int] = None
    warranty_expiry: Optional[str] = None
    is_shared: Optional[bool] = False
    notes: Optional[str] = None


class AssetResponse(BaseModel):
    id: int
    tag: str
    name: str
    category: str
    brand: Optional[str] = None
    model: Optional[str] = None
    serial_number: Optional[str] = None
    status: AssetStatus
    condition: AssetCondition
    location: Optional[str] = None
    purchase_date: Optional[str] = None
    purchase_cost: Optional[int] = None
    warranty_expiry: Optional[str] = None
    is_shared: bool
    notes: Optional[str] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# ─── Allocation Schemas ────────────────────────────────────────────────────────

class AllocationCreate(BaseModel):
    asset_id: int
    allocated_to_id: int
    notes: Optional[str] = None


class AllocationResponse(BaseModel):
    id: int
    asset_id: int
    allocated_to_id: int
    status: AllocationStatus
    notes: Optional[str] = None
    allocated_at: Optional[datetime] = None
    returned_at: Optional[datetime] = None
    asset: Optional[AssetResponse] = None
    allocated_to: Optional[UserResponse] = None

    class Config:
        from_attributes = True


# ─── Resource Booking Schemas ──────────────────────────────────────────────────

class ResourceBookingCreate(BaseModel):
    asset_id: int
    start_time: datetime
    end_time: datetime
    purpose: Optional[str] = None


class ResourceBookingResponse(BaseModel):
    id: int
    asset_id: int
    booked_by_id: int
    start_time: datetime
    end_time: datetime
    purpose: Optional[str] = None
    status: str
    created_at: Optional[datetime] = None
    asset: Optional[AssetResponse] = None
    booked_by: Optional[UserResponse] = None

    class Config:
        from_attributes = True


# ─── Maintenance Schemas ───────────────────────────────────────────────────────

class MaintenanceRecordCreate(BaseModel):
    asset_id: int
    maintenance_type: str
    description: Optional[str] = None
    performed_by: Optional[str] = None
    cost: Optional[int] = None
    scheduled_date: Optional[str] = None
    status: Optional[str] = "Scheduled"


class MaintenanceRecordResponse(BaseModel):
    id: int
    asset_id: int
    maintenance_type: str
    description: Optional[str] = None
    performed_by: Optional[str] = None
    cost: Optional[int] = None
    scheduled_date: Optional[str] = None
    completed_date: Optional[str] = None
    status: str
    created_at: Optional[datetime] = None
    asset: Optional[AssetResponse] = None

    class Config:
        from_attributes = True
