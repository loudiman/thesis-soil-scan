export interface Field {
  id: number
  name: string
  boundary_geojson: string
  area_ha: number
  created_at: string
}

export interface SensorReading {
  id: number
  field_id: number
  timestamp: string
  ph: number
  moisture_pct: number
  nitrogen_ppm: number
  phosphorus_ppm: number
  potassium_ppm: number
  source: string
}

export interface Activity {
  id: number
  field_id: number
  activity_number: number
  activity_type: string
  date: string
  notes: string
  metadata_json: string | null
}

export interface Prediction {
  id: number
  field_id: number
  sensor_reading_id: number
  timestamp: string
  soil_health_class: 'Healthy' | 'At Risk' | 'Poor'
  confidence: number
  recommendations_json: string
  feature_importances_json: string
}
