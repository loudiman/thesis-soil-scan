from sqlalchemy import Column, DateTime, ForeignKey, Integer, String, func

from ..database import Base


class MapLayerData(Base):
    __tablename__ = "map_layer_data"

    id = Column(Integer, primary_key=True, index=True)
    field_id = Column(Integer, ForeignKey("fields.id"), nullable=False)
    layer_type = Column(String, nullable=False)  # ndvi | yield
    geojson = Column(String, nullable=False)
    created_at = Column(DateTime, server_default=func.now())
