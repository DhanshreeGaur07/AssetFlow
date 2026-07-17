from pydantic import BaseModel, ConfigDict
from typing import Optional, List
from datetime import datetime
from models import UserRole, AssetStatus, AllocationStatus

class UserBase(BaseModel):
    name: str
    email: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    role: UserRole
    model_config = ConfigDict(from_attributes=True)


class AssetBase(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    status: Optional[AssetStatus] = AssetStatus.AVAILABLE
    is_shared: Optional[bool] = False

class AssetCreate(AssetBase):
    pass

class AssetResponse(AssetBase):
    id: int
    tag: str
    model_config = ConfigDict(from_attributes=True)


class AllocationBase(BaseModel):
    asset_id: int
    allocated_to_id: int
    status: Optional[AllocationStatus] = AllocationStatus.ACTIVE

class AllocationCreate(AllocationBase):
    pass

class AllocationResponse(AllocationBase):
    id: int
    asset: Optional[AssetResponse] = None
    allocated_to: Optional[UserResponse] = None
    model_config = ConfigDict(from_attributes=True)


class ResourceBookingBase(BaseModel):
    asset_id: int
    start_time: datetime
    end_time: datetime

class ResourceBookingCreate(ResourceBookingBase):
    pass

class ResourceBookingResponse(ResourceBookingBase):
    id: int
    booked_by_id: int
    status: str
    asset: Optional[AssetResponse] = None
    booked_by: Optional[UserResponse] = None
    model_config = ConfigDict(from_attributes=True)
