import type { SkillCategory } from '../../types/skill'
import styles from './TechSkills.module.css'
import {
    Code2,
    Monitor,
    Server,
    Database,
    RadioTower,
    Network,
    Brain,
    Cpu,
    ShieldCheck,
    Layers,
    Terminal,
    FileCode,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

const categoryIcons: Partial<Record<string, LucideIcon>> = {
    'programming-languages': Code2,
    'frontend-development': Monitor,
    'backend-development': Server,
    'databases-caching': Database,
    'messaging-streaming': RadioTower,
    'systems-infrastructure': Network,
    'artificial-intelligence': Brain,
    'industrial-control-systems': Cpu,
    'testing-quality-assurance': ShieldCheck,
    'architecture-design': Layers,
    'development-tools': Terminal,
    'documentation-modeling': FileCode,
}

interface SkillGroupProps {
    category: SkillCategory
}

export default function TechSkills({
    category,
}: SkillGroupProps) {
    const Icon = categoryIcons[category.id] ?? Code2
    return (
        <section
            className={styles.techSkills}
            aria-labelledby={`${category.id}-heading`}
        >
            <div className={styles.groupHeader}>
                 <div
                    className={styles.iconContainer}
                    aria-hidden="true"
                 >
                <Icon
                    className={styles.icon}
                    size={22}
                    strokeWidth={1.75}
                />
                </div>
                <h3
                    id={`${category.id}-heading`}
                    className={styles.heading}
                >
                    {category.title}
                </h3>

            </div>

            <ul
                className={styles.skillList}
                aria-label={`${category.title} skills`}
            >
                {category.skills.map((skill) => (
                    <li
                        key={skill}
                        className={styles.skill}
                    >
                        {skill}
                    </li>
                ))}
            </ul>

        </section>
    )
}