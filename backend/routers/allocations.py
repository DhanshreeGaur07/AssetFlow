from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from .. import schemas, models, auth
from ..database import get_db

router = APIRouter(prefix="/api/allocations", tags=["allocations"])

@router.post("/", response_model=schemas.AllocationResponse)
def allocate_asset(
    allocation: schemas.AllocationCreate, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.require_role([models.UserRole.ADMIN, models.UserRole.ASSET_MANAGER]))
):
    # Check if asset exists
    asset = db.query(models.Asset).filter(models.Asset.id == allocation.asset_id).first()
    if not asset:
        raise HTTPException(status_code=404, detail="Asset not found")

    # Check conflict rule: You can't allocate an asset that's already taken
    if asset.status == models.AssetStatus.ALLOCATED:
        # Find who holds it
        current_allocation = db.query(models.Allocation).filter(
            models.Allocation.asset_id == asset.id,
            models.Allocation.status == models.AllocationStatus.ACTIVE
        ).first()
        
        held_by = "Someone"
        if current_allocation and current_allocation.allocated_to:
            held_by = current_allocation.allocated_to.name
            
        raise HTTPException(
            status_code=409, 
            detail=f"Already allocated to {held_by}. Submit a transfer request instead."
        )

    # Proceed to allocate
    db_allocation = models.Allocation(**allocation.model_dump())
    db.add(db_allocation)
    
    # Update asset status
    asset.status = models.AssetStatus.ALLOCATED
    
    db.commit()
    db.refresh(db_allocation)
    return db_allocation

@router.get("/", response_model=List[schemas.AllocationResponse])
def get_allocations(asset_id: int = None, db: Session = Depends(get_db)):
    query = db.query(models.Allocation)
    if asset_id:
        query = query.filter(models.Allocation.asset_id == asset_id)
    return query.all()
