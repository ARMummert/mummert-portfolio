import { Compass, Mountain } from 'lucide-react'

import SectionHeader from '../components/ui/SectionHeader'
import { about } from '../data/about'

import styles from './About.module.css'

export default function About() {
    return (
        <section
            id="about"
            className={styles.about}
            aria-labelledby="about-heading"
        >
            <div className={styles.container}>

                <SectionHeader
                    id="about-heading"
                    eyebrow="06 / Behind the Code"
                    title="About Me"
                />

                <div className={styles.aboutContent}>

                    <div className={styles.biography}>
                        {about.biography.map((paragraph) => (
                            <p key={paragraph}>
                                {paragraph}
                            </p>
                        ))}
                    </div>

                    <div className={styles.interestsGrid}>

                        <section
                            className={styles.interestCard}
                            aria-labelledby="engineering-interests-heading"
                        >
                            <div className={styles.iconContainer}>
                                <Compass
                                    size={24}
                                    aria-hidden="true"
                                />
                            </div>

                            <h3
                                id="engineering-interests-heading"
                                className={styles.interestTitle}
                            >
                                Engineering Interests
                            </h3>

                            <ul
                                className={styles.interestList}
                                aria-labelledby="engineering-interests-heading"
                                role="list"
                            >
                                {about.engineeringInterests.map((interest) => (
                                    <li key={interest}>
                                        {interest}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section
                            className={styles.interestCard}
                            aria-labelledby="personal-interests-heading"
                        >
                            <div className={styles.iconContainer}>
                                <Mountain
                                    size={24}
                                    aria-hidden="true"
                                />
                            </div>

                            <h3
                                id="personal-interests-heading"
                                className={styles.interestTitle}
                            >
                                Beyond Engineering
                            </h3>

                            <ul
                                className={styles.interestList}
                                aria-labelledby="personal-interests-heading"
                                role="list"
                            >
                                {about.personalInterests.map((interest) => (
                                    <li key={interest}>
                                        {interest}
                                    </li>
                                ))}
                            </ul>
                        </section>

                    </div>
                </div>
            </div>
        </section>
    )
}
