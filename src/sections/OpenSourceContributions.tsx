import { GitPullRequest } from 'lucide-react'

import SectionHeader from '../components/ui/SectionHeader'
import ContributionCard from '../components/ui/ContributionCard'

import { contributions as defaultContributions } from '../data/contributions'
import type { Contribution } from '../types/contribution'

import styles from './OpenSourceContributions.module.css'

interface OpenSourceContributionsProps {
    contributions?: Contribution[]
}

export default function OpenSourceContributions({
    contributions = defaultContributions,
}: OpenSourceContributionsProps) {
    return (
        <section
            id="open-source"
            className={styles.openSource}
            aria-labelledby="open-source-heading"
        >
            <div className={styles.container}>

                <SectionHeader
                    id="open-source-heading"
                    eyebrow="05 / Collaborative Development"
                    title="Open-Source Contributions"
                    description="Contributing to open-source software through problem-solving, code improvements, testing, and collaborative development."
                />

                {contributions.length > 0 ? (
                    <div className={styles.contributionList}>

                        {contributions.map((contribution) => (
                            <ContributionCard
                                key={contribution.id}
                                contribution={contribution}
                            />
                        ))}

                    </div>
                ) : (
                    <div className={styles.emptyState}>

                        <div
                            className={styles.emptyStateIcon}
                            aria-hidden="true"
                        >
                            <GitPullRequest
                                size={32}
                                strokeWidth={1.5}
                            />
                        </div>

                        <h3 className={styles.emptyStateTitle}>
                            Contributions in Development
                        </h3>

                        <p className={styles.emptyStateDescription}>
                            Open-source contributions will be added
                            here as they develop.
                        </p>

                    </div>
                )}

            </div>
        </section>
    )
}
