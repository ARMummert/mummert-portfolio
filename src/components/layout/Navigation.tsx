import styles from './Navigation.module.css'

const navigationLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
]

export default function Navigation() {
    return (
        <nav
            className={styles.navigation}
            aria-label="navigation"
        >
            <ul className={styles.navigationList}>
                {navigationLinks.map((link) => (
                    <li
                        key={link.href}
                        className={styles.navigationItem}
                    >
                        <a
                            href={link.href}
                            className={styles.navigationLink}
                        >
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}