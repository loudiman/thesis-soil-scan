"""Seed one demo field — Benguet ag belt, La Trinidad, ~5ha polygon."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent))

from app.database import SessionLocal
from app.models.field import Field

# Irregular ~5ha polygon near La Trinidad, Benguet (~16.465°N 120.594°E)
# 250m × 200m ≈ 5ha; coords in [lon, lat] GeoJSON order
BOUNDARY = {
    "type": "Feature",
    "properties": {"name": "La Trinidad Demo Field"},
    "geometry": {
        "type": "Polygon",
        "coordinates": [
            [
                [120.5928, 16.4662],
                [120.5951, 16.4659],
                [120.5953, 16.4638],
                [120.5934, 16.4636],
                [120.5925, 16.4648],
                [120.5928, 16.4662],
            ]
        ],
    },
}


def main():
    db = SessionLocal()
    try:
        if db.query(Field).first():
            print("Field already seeded.")
            return
        field = Field(
            name="La Trinidad Demo Field",
            boundary_geojson=json.dumps(BOUNDARY),
            area_ha=5.02,
        )
        db.add(field)
        db.commit()
        db.refresh(field)
        print(f"Seeded field id={field.id}: {field.name}")
    finally:
        db.close()


if __name__ == "__main__":
    main()
