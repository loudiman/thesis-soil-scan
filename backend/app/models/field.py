from sqlalchemy import Column, DateTime, Float, Integer, String, func

from ..database import Base


class Field(Base):
    __tablename__ = "fields"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    boundary_geojson = Column(String, nullable=False)
    area_ha = Column(Float, nullable=False)
    created_at = Column(DateTime, server_default=func.now())
