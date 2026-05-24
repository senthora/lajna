import styles from './LocationPage.module.css'

import Map from './MapContainer'
import HeroCard from "./HeroCard";
import {Button} from "@/components";

export const LocationPage = () => {
    return (
        <main className={styles.page}>
            <HeroCard />
            <section className={styles.mapSection}>
                <div className={styles.mapToolbar}>
                    <p className={styles.description}>
                        Na karti su plavim označene lokacije na kojima je prema Odluci
                        Grada Zagreba dozvoljeno psa šetati bez lajne. Pregledaj lokacije
                        (označene plavim) ili tap Moja lokacija za automatsko lociranje tvog uređaja.
                    </p>
                    <div className={styles.mapButtonWrapper}>
                        <Button variant="primary">
                            📍 Moja lokacija
                        </Button>
                    </div>
                </div>
                <div className={styles.mapCard}>
                    <Map />
                </div>
            </section>
            <section className={styles.infoSection}>
                <p className={styles.description}>
                    Ako imaš psa kojeg zakon smatra opasnom pasminom,
                    dodatno se informiraj jer za njih vrijede druga pravila.
                </p>
                <div className={styles.infoButtonWrapper}>
                    <a
                        href="https://www.zagreb.hr/userdocsimages/Poljoprivreda/Savjetovanje%20s%20javnošću/Odluka%20o%20uvjetima%20i%20načinu%20držanja%20kućnih%20ljubimaca.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.infoLink}
                    >
                        <Button variant="secondary">
                            📄 Gradska odluka o uvjetima i načinu držanja kućnih ljubimaca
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
