import { MapContainer, Polygon, TileLayer } from 'react-leaflet'
import { dogAreas, isPolygon } from '@/api'

import styles from './MapContainer.module.css'

const Map = () => {
  return (
    <MapContainer center={[45.815, 15.981]} zoom={13} className={styles.mapContainer}>
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {dogAreas.map((feature) => {
        if (isPolygon(feature)) {
          return (
            <Polygon
              key={feature.properties.id}
              positions={feature.geometry.coordinates.map((ring) => ring.map(toLatLng))}
            />
          )
        }
        return null
      })}
    </MapContainer>
  )
}

const toLatLng = (coords: number[]): [number, number] => {
  const [lon, lat] = coords
  return [lat, lon]
}

export default Map
