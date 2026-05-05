import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useEffect } from 'react'
import { GeoJSON, MapContainer, TileLayer, useMap } from 'react-leaflet'
import { useBoundary } from '../../hooks/useMapLayers'
import styles from './FieldMap.module.css'

const ESRI_SATELLITE =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'

const BOUNDARY_STYLE = {
  color: '#27ae60',
  weight: 2,
  fillColor: '#27ae60',
  fillOpacity: 0.12,
}

function BoundaryFitter({ geojson }: { geojson: object | null }) {
  const map = useMap()
  useEffect(() => {
    if (!geojson) return
    const layer = L.geoJSON(geojson as GeoJSON.GeoJsonObject)
    map.fitBounds(layer.getBounds(), { padding: [24, 24] })
  }, [geojson, map])
  return null
}

interface Props {
  fieldId: number
}

export default function FieldMap({ fieldId }: Props) {
  const { data: boundary } = useBoundary(fieldId)

  return (
    <div className={styles.container}>
      <MapContainer
        center={[16.465, 120.593]}
        zoom={15}
        style={{ width: '100%', height: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          url={ESRI_SATELLITE}
          attribution="Tiles &copy; Esri"
          maxZoom={19}
        />
        {boundary && (
          <>
            <GeoJSON data={boundary} style={BOUNDARY_STYLE} />
            <BoundaryFitter geojson={boundary} />
          </>
        )}
      </MapContainer>
    </div>
  )
}
