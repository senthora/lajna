import { MapContainer, TileLayer, Polygon } from 'react-leaflet'
import { dogAreas, isPolygon } from '@/api'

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
