import styles from './Footer.module.css'

export const Footer = () => {
    return (
        <footer className={styles.footer}>
            <p className={styles.text}>
                Stranica je isključivo informativna i može odstupati od
                stvarnog stanja.
            </p>

            <p className={styles.signature}>
                Senthora 2026.
            </p>
        </footer>
    )
}
