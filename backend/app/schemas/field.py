from datetime import datetime

from pydantic import BaseModel


class FieldBase(BaseModel):
    name: str
    boundary_geojson: str
    area_ha: float


class FieldCreate(FieldBase):
    pass


class FieldOut(FieldBase):
    id: int
    created_at: datetime

    model_config = {"from_attributes": True}
