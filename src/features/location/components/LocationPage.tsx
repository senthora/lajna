// src/features/location/components/LocationPage.tsx
import { Button } from '@/components'
import { MapContainer } from './MapContainer'
import styles from './LocationPage.module.css'

export const LocationPage = () => {
    return (
        <div className={styles.page}>
            <div className={styles.container}>
                {/* Header */}
                <h1 className={styles.title}>Lajna?</h1>
                <p className={styles.subtitle}>
                    Smije li pas ovdje biti bez lajne?
                </p>

                {/* Map */}
                <MapContainer />

                {/* Helper text */}
                <p className={styles.helperText}>
                    Savjet: Klikni na kartu ili koristi svoju lokaciju
                </p>

                {/* Actions */}
                <Button>Moja lokacija</Button>
                <Button variant="secondary">Učitaj GeoJSON</Button>

                {/* Status */}
                <p className={styles.status}>Učitano zona: 0</p>

                {/* Divider */}
                <div className={styles.divider} />

                {/* Disclaimer */}
                <p className={styles.disclaimer}>
                    Podaci su informativni i mogu odstupati od stvarnog stanja.
                </p>
            </div>
        </div>
    )
}
