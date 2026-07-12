from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from .. import schemas, models, auth
from ..database import get_db

router = APIRouter(prefix="/api/assets", tags=["assets"])

@router.get("/", response_model=List[schemas.AssetResponse])
def get_assets(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    assets = db.query(models.Asset).offset(skip).limit(limit).all()
    return assets

@router.post("/", response_model=schemas.AssetResponse)
def create_asset(
    asset: schemas.AssetCreate, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.require_role([models.UserRole.ADMIN, models.UserRole.ASSET_MANAGER]))
):
    # Generate an Asset Tag (e.g., AF-0001)
    last_asset = db.query(models.Asset).order_by(models.Asset.id.desc()).first()
    next_id = last_asset.id + 1 if last_asset else 1
    tag = f"AF-{next_id:04d}"

    db_asset = models.Asset(**asset.model_dump(), tag=tag)
    db.add(db_asset)
    db.commit()
    db.refresh(db_asset)
    return db_asset

@router.get("/{asset_id}", response_model=schemas.AssetResponse)
def get_asset(asset_id: int, db: Session = Depends(get_db)):
    asset = db.query(models.Asset).filter(models.Asset.id == asset_id).first()
    if not asset:
        raise HTTPException(status_code=404, detail="Asset not found")
    return asset
