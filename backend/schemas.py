from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

class UserBase(BaseModel):
    name: str
    email: EmailStr
    role: str
    department_id: Optional[int] = None
    is_active: bool = True

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    
    class Config:
        from_attributes = True

class DepartmentBase(BaseModel):
    name: str
    head_id: Optional[int] = None
    parent_id: Optional[int] = None
    is_active: bool = True

class DepartmentCreate(DepartmentBase):
    pass

class DepartmentResponse(DepartmentBase):
    id: int
    
    class Config:
        from_attributes = True

class AssetCategoryBase(BaseModel):
    name: str

class AssetCategoryCreate(AssetCategoryBase):
    pass

class AssetCategoryResponse(AssetCategoryBase):
    id: int

    class Config:
        from_attributes = True

class AssetBase(BaseModel):
    name: str
    category_id: int
    serial_number: Optional[str] = None
    acquisition_date: Optional[datetime] = None
    acquisition_cost: Optional[float] = None
    condition: Optional[str] = None
    location: Optional[str] = None
    is_shared: bool = False

class AssetCreate(AssetBase):
    pass

class AssetResponse(AssetBase):
    id: int
    tag: str
    status: str
    
    class Config:
        from_attributes = True

class AllocationBase(BaseModel):
    asset_id: int
    allocated_to_id: Optional[int] = None
    department_id: Optional[int] = None
    expected_return_date: Optional[datetime] = None
    notes: Optional[str] = None

class AllocationCreate(AllocationBase):
    pass

class AllocationResponse(AllocationBase):
    id: int
    return_date: Optional[datetime] = None
    status: str
    
    class Config:
        from_attributes = True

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
    
    class Config:
        from_attributes = True

class MaintenanceRequestBase(BaseModel):
    asset_id: int
    issue_description: str
    priority: str

class MaintenanceRequestCreate(MaintenanceRequestBase):
    pass

class MaintenanceRequestResponse(MaintenanceRequestBase):
    id: int
    requested_by_id: int
    status: str
    created_at: datetime
    
    class Config:
        from_attributes = True
