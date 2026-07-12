from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from .. import schemas, models, auth
from ..database import get_db

router = APIRouter(prefix="/api/maintenance", tags=["maintenance"])


@router.post("/", response_model=schemas.MaintenanceRecordResponse)
def create_maintenance_record(
    record: schemas.MaintenanceRecordCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.require_role([models.UserRole.ADMIN, models.UserRole.ASSET_MANAGER]))
):
    asset = db.query(models.Asset).filter(models.Asset.id == record.asset_id).first()
    if not asset:
        raise HTTPException(status_code=404, detail="Asset not found")

    db_record = models.MaintenanceRecord(**record.model_dump())
    db.add(db_record)

    # Update asset status to maintenance
    if record.status == "Scheduled" or record.status == "In Progress":
        asset.status = models.AssetStatus.MAINTENANCE

    db.commit()
    db.refresh(db_record)
    return db_record


@router.get("/", response_model=List[schemas.MaintenanceRecordResponse])
def get_maintenance_records(asset_id: int = None, db: Session = Depends(get_db)):
    query = db.query(models.MaintenanceRecord)
    if asset_id:
        query = query.filter(models.MaintenanceRecord.asset_id == asset_id)
    return query.all()


@router.patch("/{record_id}", response_model=schemas.MaintenanceRecordResponse)
def update_maintenance_record(
    record_id: int,
    update_data: dict,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.require_role([models.UserRole.ADMIN, models.UserRole.ASSET_MANAGER]))
):
    record = db.query(models.MaintenanceRecord).filter(models.MaintenanceRecord.id == record_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Maintenance record not found")

    for key, value in update_data.items():
        if hasattr(record, key):
            setattr(record, key, value)

    db.commit()
    db.refresh(record)
    return record
