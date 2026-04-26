import { MapContainer, TileLayer } from 'react-leaflet'

function Map() {
    return (
        <MapContainer
            style={{ height: '100%', width: '100%' }}
            zoom={13}
            center={[45.815, 15.981]}
        >
            <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
        </MapContainer>
    )
}

export default Map
