import type { Project } from '../../types/project'
import styles from './ProjectCard.module.css'

interface ProjectCardProps {
    project: Project
}

export default function ProjectCard({
    project,
}: ProjectCardProps) {
    return (
        <article
            className={styles.card}
            aria-labelledby={`${project.id}-heading`}
        >
            {project.image && (
            <div className={styles.imageContainer}>
                <img
                    src={project.image.src}
                    alt={project.image.alt}
                    className={styles.image}
                    loading="lazy"
                    decoding="async"
                />
            </div>
            )}
            <div className={styles.cardHeader}>

                <p className={styles.category}>
                    {project.category}
                </p>

                <h3
                    id={`${project.id}-heading`}
                    className={styles.title}
                >
                    {project.title}
                </h3>

                <p className={styles.status} data-status={project.status}>
                    <span
                        className={styles.statusIndicator}
                        aria-hidden="true"
                    />

                    {project.status}
                </p>

            </div>

            <p className={styles.description}>
                {project.description}
            </p>

            <div className={styles.cardFooter}>
                <ul
                    className={styles.technologies}
                    aria-label="Technologies"
                >
                    {project.technologies.map((technology) => (
                        <li
                            key={technology}
                            className={styles.technology}
                        >
                            {technology}
                        </li>
                    ))}
                </ul>
                {(project.repositoryURL || project.documentationURL || project.demoURL) && (
                <div className={styles.projectLinks}>
                     {project.repositoryURL && (
                         <a
                            href={project.repositoryURL}
                            className={styles.projectLink}
                            target="_blank"
                            rel="noopener noreferrer"
                         >
                            Source Code
                         </a>
                    )}
                    {(project.documentationURL && (
                        <a
                            href={project.documentationURL}
                            className={styles.projectLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            >
                            Documentation
                        </a>
                    ))}
                    {(project.demoURL && (
                        <a
                            href={project.demoURL}
                            className={styles.projectLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            >
                            Live Demo
                        </a>
                    ))}
                </div>
            )}
            </div>
        </article>
    )
}
