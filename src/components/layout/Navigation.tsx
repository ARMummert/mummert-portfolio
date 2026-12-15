import styles from './Navigation.module.css'
import { useActiveSection } from '../../hooks/useActiveSection'

const navigationLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
]

const sectionIds = navigationLinks.map(
    (link) => link.href.slice(1)
)

export default function Navigation() {
    const activeSection = useActiveSection(sectionIds);

    return (
        <ul className={styles.navigationList}>
            {navigationLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1)

                return (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            className={styles.navigationLink}
                            aria-current={
                                isActive ? 'location' : undefined
                            }

                        >
                            {link.label}
                        </a>
                    </li>
                )
            })}
        </ul>
    )
}
