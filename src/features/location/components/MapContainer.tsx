import { MapContainer, TileLayer, Polygon, Circle } from 'react-leaflet'
import { dogAreas, isPolygon, isPoint } from '@/api'

export const Map = () => {
    return (
        <MapContainer
            center={[45.815, 15.981]}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
        >
            <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {dogAreas.map((feature) => {
                if (isPolygon(feature)) {
                    return (
                        <Polygon
                            key={feature.properties.id}
                            positions={feature.geometry.coordinates.map((ring) =>
                                ring.map(toLatLng)
                            )}
                        />
                    )
                }
                if (isPoint(feature)) {
                    return (
                        <Circle
                            key={feature.properties.id}
                            center={toLatLng(feature.geometry.coordinates)}
                            radius={feature.properties.radius ?? 50}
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
