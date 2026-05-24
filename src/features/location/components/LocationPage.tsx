import styles from './LocationPage.module.css'

import Map from './MapContainer'
import {Button} from "@/components";

export const LocationPage = () => {
    return (
        <main className={styles.page}>
            <header className={styles.hero}>
                <div className={styles.halo} />
                <div className={styles.logoWrapper}>
                    <img
                        src="/logo.svg"
                        alt="Lajna logotip"
                        className={styles.logo}
                    />
                    <div className={styles.logoShadow} />
                </div>
                <div className={styles.heroCard}>
                    <p className={styles.heroDescription}>
                        Ne lajemo bezveze! Baci oko na mapu i saznaj na kojim
                        zagrebačkim lokacijama pas smije bez lajne.
                    </p>
                    <div className={styles.locationChip}>
                        <span className={styles.locationDot} />
                        Zagreb, Hrvatska
                    </div>
                </div>
            </header>
            <section className={styles.mapSection}>
                <div className={styles.mapToolbar}>
                    <p className={`${styles.description} ${styles.descriptionWide}`}>
                        Pregledaj lokacije (plave zone) ili tap Moja lokacija za automatsko lociranje.
                    </p>
                    <div className={styles.mapButtonWrapper}>
                        <Button className={styles.primaryButton}>
                            📍 Moja lokacija
                        </Button>
                    </div>
                </div>
                <div className={styles.mapCard}>
                    <Map />
                </div>
            </section>
            <section className={styles.infoSection}>
                <p className={`${styles.description} ${styles.descriptionNarrow}`}>
                    ⚠️ Ako imaš psa kojeg zakon smatra opasnom pasminom,
                    dodatno se informiraj jer za njih vrijede druga pravila.
                </p>
                <div className={styles.infoButtonWrapper}>
                    <a
                        href="https://www.zagreb.hr/userdocsimages/Poljoprivreda/Savjetovanje%20s%20javnošću/Odluka%20o%20uvjetima%20i%20načinu%20držanja%20kućnih%20ljubimaca.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.infoLink}
                    >
                        <Button className={styles.documentButton}>
                            <span>Gradska odluka o uvjetima i načinu držanja kućnih ljubimaca</span>
                            <span className={styles.documentBadge}>PDF</span>
                        </Button>
                    </a>
                </div>
            </section>
            <footer className={styles.footer}>
                <p className={styles.footerText}>
                    Stranica je isključivo informativna, made by vlasnici dva mix terijera jer... terijeri.
                    Lajna nije službena aplikacija Grada Zagreba i ne predstavlja zakonsko tumačenje propisa.
                </p>
                <p className={styles.footerSignature}>
                    Senthora 2026.
                </p>
            </footer>
        </main>
    )
}
