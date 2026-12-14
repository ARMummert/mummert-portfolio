import {
    FlaskConical,
    Network,
    ShieldCheck,
    GitBranch,
    Code2,
    FileText,
    Lock,
    Activity,
    GitPullRequest,
    Workflow,
    Gauge,
    RefreshCw,
    Check,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'
import type { EngineeringPractice } from '../../types/engineering-practice'
import styles from './EngineeringPracticeCard.module.css'

interface PracticeCardProps {
    practice: EngineeringPractice
}

const practiceIcons: Partial<Record<string, LucideIcon>> = {
    'test-driven-development': FlaskConical,
    'system-architecture': Network,
    'reliability-resilience': ShieldCheck,
    'continuous-integration-deployment': GitBranch,
    'clean-code-design': Code2,
    'technical-documentation': FileText,
    'security-by-design': Lock,
    'observability-monitoring': Activity,
    'version-control': GitPullRequest,
    'requirements-modeling': Workflow,
    'performance-scalability': Gauge,
    'continuous-improvement': RefreshCw,
}

export default function PracticeCard({
    practice,
}: PracticeCardProps) {

    const Icon = practiceIcons[practice.id] ?? Code2

    return (
        <article
            className={styles.card}
            aria-labelledby={`${practice.id}-heading`}
        >
            <div className={styles.cardHeader}>

                <div
                    className={styles.iconContainer}
                    aria-hidden="true"
                >
                    <Icon
                        className={styles.icon}
                        size={24}
                        strokeWidth={1.75}
                    />
                </div>

                <h3
                    id={`${practice.id}-heading`}
                    className={styles.title}
                >
                    {practice.title}
                </h3>

            </div>

            <p className={styles.description}>
                {practice.description}
            </p>

            <div className={styles.principlesContainer}>

                <ul
                    className={styles.principles}
                    aria-label="Engineering principles"
                    role="list"
                >
                    {practice.principles.map((principle) => (
                        <li
                            key={principle}
                            className={styles.principle}
                        >
                            <Check
                                className={styles.checkIcon}
                                size={15}
                                aria-hidden="true"
                            />

                            <span>{principle}</span>
                        </li>
                    ))}
                </ul>

            </div>

        </article>
    )
}
