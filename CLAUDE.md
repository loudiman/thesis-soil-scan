# Soil Scan — Agricultural Field Dashboard

Undergrad thesis full-stack web app. Visualizes soil sensor readings + satellite map + ML soil-health predictions. Implements Stitch design "Field Data Dashboard V1" (project `16044712699762433454`, screen `4d94c18cedb242cd86ce2ed930c3d2d5`).

**Source of truth:** `C:\Users\loudi\.claude\plans\breezy-whistling-sparkle.md` — full multi-phase plan w/ schema, endpoints, ML approach, verification steps.

## Environment Notes

- Python 3.12 required — use `py -3.12 -m venv .venv` (system Python 3.14 lacks wheels for pydantic-core/shapely)

## Decisions Locked

- Single-user demo, no auth, local-only deployment
- Synthetic ML training data (no real lab data)
- Only Dashboard + Sensors fully built; Crop Rotation / Notes / Weather are stubs
- Demo field: Benguet ag belt, ~16.46°N 120.59°E, ~5ha
- Charts: Recharts. CSV: parse → DB rows, no disk persistence
- Phasing: vertical thin slices (each phase demoable end-to-end)

## Tech Stack

| Layer | Choice |
|---|---|
| Frontend | React 18 + Vite 5 + TS, React Router v6 |
| Maps | Leaflet 1.9 + react-leaflet 4.2 (ESRI World Imagery tiles) |
| Charts | Recharts 2.12 |
| Tables | TanStack Table v8 |
| Server state | TanStack Query v5 |
| UI state | Zustand 4.5 |
| HTTP | Axios 1.7 |
| Styling | CSS Modules + CSS custom properties (design tokens) |
| Backend | Python 3.11 + FastAPI 0.111 + Uvicorn |
| DB | SQLite (SQLAlchemy 2.0 + Alembic) |
| ML | scikit-learn 1.5 RandomForestClassifier + joblib |
| Spatial | Shapely 2.0 |
| Data | Pandas 2.2 + NumPy 1.26 |

## Folder Structure

```
thesis-soil-scan/
├── frontend/   React + Vite app (dev :5173)
└── backend/    FastAPI app (dev :8000)
```

Frontend layout: `src/{components,pages,hooks,api,store,types,styles}/`
Backend layout: `app/{models,schemas,routers,services,ml}/`

## Dev Commands (PowerShell)

```powershell
# Backend
cd backend; python -m venv .venv; .venv\Scripts\Activate.ps1
pip install -r requirements.txt
alembic upgrade head
python scripts/seed_field.py        # phase 2+
python scripts/seed_sensors.py      # phase 3+
python -m app.ml.model_trainer      # phase 4+ (one-time)
uvicorn app.main:app --reload --port 8000

# Frontend (separate terminal)
cd frontend; npm install; npm run dev
```

→ App: `http://localhost:5173` (proxies `/api` → `:8000`)
→ Swagger: `http://localhost:8000/docs`

## DB Schema (SQLite)

- `fields` — id, name, boundary_geojson TEXT, area_ha, created_at
- `sensor_readings` — id, field_id, ts, ph, moisture_pct, n/p/k_ppm, source
- `activities` — id, field_id, activity_number, activity_type, date, notes, metadata_json
- `predictions` — id, field_id, sensor_reading_id, ts, soil_health_class, confidence, recommendations_json, feature_importances_json
- `map_layer_data` — id, field_id, layer_type (ndvi/yield), geojson, created_at

## API (`/api/v1`)

`/fields`, `/sensors/{id}[/history]`, `/sensors/upload-csv`, `/activities`, `/predictions/{id}`, `/predictions/run`, `/map-layers/{id}/{ndvi|yield|boundary}`

## Phases

1. Foundation + 3-pane layout shell
2. Map pane (Leaflet + boundary)
3. Sensors slice (chart + CSV upload)
4. ML predictions slice (synthetic train → right pane)
5. Activities + map overlays (NDVI/yield)
6. Polish + stub pages + visual QA

Each phase = vertical end-to-end. Don't skip ahead.

## Conventions

- CSS vars in `tokens.css`; primary `#27AE60`, Manrope (display) + Inter (body), 4px grid, 8px radius
- All endpoints under `/api/v1`
- ML model loaded once in FastAPI `lifespan`; sync `predict()`
- GeoJSON stored as TEXT; spatial ops in Python via Shapely (no PostGIS)
- `.mcp.json` is gitignored (contains Stitch API key)

## Conventions to Avoid

- No auth/users — don't add login flows
- No Tailwind — design tokens via CSS vars
- No PostgreSQL/PostGIS — SQLite only
- Don't persist uploaded CSV files to disk
