import styles from './MapContainer.module.css'

export const MapContainer = () => {
    return (
        <div className={styles.mapContainer}>
            <div className={styles.mapPlaceholder}>
                {/* Map will be rendered here later */}
            </div>
        </div>
    )
}
