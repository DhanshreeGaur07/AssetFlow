from pydantic import BaseModel, ConfigDict
from typing import Generic, TypeVar, Optional, Any

T = TypeVar("T")

class MetaData(BaseModel):
    page: Optional[int] = None
    page_size: Optional[int] = None
    total: Optional[int] = None

class ErrorDetails(BaseModel):
    code: str
    message: str
    details: Optional[dict[str, Any]] = None

class SuccessResponse(BaseModel, Generic[T]):
    success: bool = True
    data: T
    meta: Optional[MetaData] = None

class ErrorResponse(BaseModel):
    success: bool = False
    error: ErrorDetails

class PaginationParams(BaseModel):
    page: int = 1
    page_size: int = 20
    sort: Optional[str] = None
    order: Optional[str] = "asc"
