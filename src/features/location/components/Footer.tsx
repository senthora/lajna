import styles from './Footer.module.css'

export const Footer = () => {
    return (
        <footer className={styles.footer}>
            <p className={styles.text}>
                Stranica je isključivo informativna, made by vlasnici dva mix terijera jer... terijeri.
                Nije financirana od Grada Zagreba i nije službena.
            </p>

            <p className={styles.signature}>
                Senthora 2026.
            </p>
        </footer>
    )
}
