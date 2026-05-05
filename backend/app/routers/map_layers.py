import json

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models.field import Field
from ..models.map_layer_data import MapLayerData

router = APIRouter(prefix="/map-layers", tags=["map-layers"])


@router.get("/{field_id}/boundary")
def get_boundary(field_id: int, db: Session = Depends(get_db)):
    field = db.query(Field).filter(Field.id == field_id).first()
    if not field:
        raise HTTPException(status_code=404, detail="Field not found")
    return json.loads(field.boundary_geojson)


@router.get("/{field_id}/ndvi")
def get_ndvi(field_id: int, db: Session = Depends(get_db)):
    layer = (
        db.query(MapLayerData)
        .filter(MapLayerData.field_id == field_id, MapLayerData.layer_type == "ndvi")
        .order_by(MapLayerData.created_at.desc())
        .first()
    )
    if not layer:
        raise HTTPException(status_code=404, detail="NDVI layer not found")
    return json.loads(layer.geojson)


@router.get("/{field_id}/yield")
def get_yield(field_id: int, db: Session = Depends(get_db)):
    layer = (
        db.query(MapLayerData)
        .filter(MapLayerData.field_id == field_id, MapLayerData.layer_type == "yield")
        .order_by(MapLayerData.created_at.desc())
        .first()
    )
    if not layer:
        raise HTTPException(status_code=404, detail="Yield layer not found")
    return json.loads(layer.geojson)
