import type { Contribution } from '../../types/contribution'

interface ContributionCardProps {
    contribution: Contribution
}

export default function ContributionCard({
    contribution,
}: ContributionCardProps) {

    const links = [
        {
            label: 'Repository',
            href: contribution.repositoryUrl,
        },
        {
            label: 'View Issue',
            href: contribution.issueUrl,
        },
        {
            label: 'Pull Request',
            href: contribution.pullRequestUrl,
        },
    ].filter((link) => Boolean(link.href))

    return (
        <article
            aria-labelledby={`${contribution.id}-heading`}
        >
            <div>
                <p>{contribution.repository}</p>

                <p data-status={contribution.status}>
                    {contribution.status}
                </p>
            </div>

            <h3 id={`${contribution.id}-heading`}>
                {contribution.title}
            </h3>

            <p>{contribution.type}</p>

            <p>{contribution.description}</p>

            <ul aria-label="Technologies">
                {contribution.technologies.map((technology) => (
                    <li key={technology}>
                        {technology}
                    </li>
                ))}
            </ul>

            {links.length > 0 && (
                <div>
                    {links.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            )}
        </article>
    )
}
