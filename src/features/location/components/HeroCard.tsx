import styles from './HeroCard.module.css'

export const HeroCard = () => {
    return (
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
            <div className={styles.card}>
                <p className={styles.description}>
                    Ne lajemo bezveze! Baci oko na mapu i saznaj na kojim
                    zagrebačkim lokacijama pas smije bez lajne.
                </p>
                <div className={styles.locationChip}>
                    <span className={styles.locationDot} />
                    Zagreb, Hrvatska
                </div>
            </div>
        </header>
    )
}

export default HeroCard
