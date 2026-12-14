import styles from './Hero.module.css'
import {profile} from "../../data/profile.ts";

export default function Hero() {
    return (
        <section
            id="home"
            className={styles.hero}
            aria-labelledby="hero-heading"
        >
            <div className={styles.container}>
                <div className={styles.content}>

                    <p className={styles.eyebrow}>
                        Hello, I'm
                    </p>

                    <h1 id="hero-heading">
                        {profile.name}
                    </h1>

                    <p className={styles.title}>
                        {profile.role}
                    </p>

                    <p className={styles.description}>
                        {profile.introduction}
                    </p>

                    <p className={styles.location}>
                        {profile.location}
                    </p>
                    <div className={styles.actions}>
                        <a
                            href="#projects"
                            className={styles.primaryButton}
                        >
                            Explore My Work
                        </a>
                        <a
                            href={`${import.meta.env.BASE_URL}${profile.resume.path}`}
                            className={styles.secondaryButton}
                            download={profile.resume.downloadName}
                        >
                            Download Résumé
                        </a>
                    </div>
                    <div className={styles.socialLinks}>
                        <a
                            href={profile.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            >
                            GitHub
                        </a>
                        <a
                            href={profile.links.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            >
                            LinkedIn
                        </a>
                        <a
                            href={`mailto:${profile.email}`}
                            >
                            Email
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}