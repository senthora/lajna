import { Button } from '@/components'
import { MapContainer } from './MapContainer'
import styles from './LocationPage.module.css'

export const LocationPage = () => {
    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <h1 className={styles.title}>
                    Lajna?
                </h1>
                <p className={styles.subtitle}>
                    Smije li pas ovdje biti bez lajne?
                </p>
                <MapContainer />
                <p className={styles.helperText}>
                    Savjet: Klikni na kartu ili koristi svoju lokaciju
                </p>
                <Button>
                    Moja lokacija
                </Button>
                <Button variant="secondary">
                    Učitaj GeoJSON
                </Button>
                <p className={styles.status}>
                    Učitano zona: 0
                </p>
                <div className={styles.divider} />
                <p className={styles.disclaimer}>
                    Podaci su informativni i mogu odstupati od stvarnog stanja.
                </p>
            </div>
        </div>
    )
}
