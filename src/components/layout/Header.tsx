import Navigation from './Navigation'
import styles from './Header.module.css'

export default function Header() {
  return (
     <header className={styles.header}>
        <div className={styles.container}>
            <a
                href="#home"
                className={styles.logo}
                aria-label="Portfolio home"
            >
                AM<span>.</span>
            </a>
            <nav aria-label="Primary navigation">
                <Navigation />
            </nav>
        </div>
    </header>
  )
}
