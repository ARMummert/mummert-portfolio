import styles from './SectionHeader.module.css'

interface SectionHeaderProps {
    id: string
    eyebrow: string
    title: string
    description?: string
}

export default function SectionHeader({
    id,
    eyebrow,
    title,
    description,
}: SectionHeaderProps) {
    return (
        <div className={styles.sectionHeader}>

            <p className={styles.eyebrow}>
                {eyebrow}
            </p>

            <h2
                id={id}
                className={styles.heading}
            >
                {title}
            </h2>

            <div
                className={styles.accentLine}
                aria-hidden="true"
            />

            {description && (
                <p className={styles.description}>
                    {description}
                </p>
            )}

        </div>
    )
}