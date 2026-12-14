import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'

import ContributionCard from '../../../src/components/ui/ContributionCard'
import type { Contribution } from '../../../src/types/contribution'

const testContribution: Contribution = {
    id: 'test-contribution',
    repository: 'example/test-project',
    title: 'Improve API response headers',
    description: 'Improve the response headers returned by the API.',
    type: 'Enhancement',
    status: 'In progress',
    technologies: [
        'TypeScript',
        'REST APIs',
    ],
    repositoryUrl: 'https://github.com/example/test-project',
}

const contributionWithIssue: Contribution = {
    ...testContribution,
    issueUrl: 'https://github.com/example/test-project/issues/24',
}

const contributionWithPullRequest: Contribution = {
    ...contributionWithIssue,
    status: 'Submitted',
    pullRequestUrl: 'https://github.com/example/test-project/pull/25',
}

describe('ContributionCard', () => {
    it('renders a named contribution article', () => {
        render(
            <ContributionCard contribution={testContribution} />
        )

        expect(
            screen.getByRole('article', {
                name: testContribution.title,
            })
        ).toBeInTheDocument()
    })

    it('renders the repository name', () => {
        render(
            <ContributionCard contribution={testContribution} />
        )

        expect(
            screen.getByText(testContribution.repository)
        ).toBeInTheDocument()
    })

    it('renders the contribution title and description', () => {
        render(
            <ContributionCard contribution={testContribution} />
        )

        expect(
            screen.getByRole('heading', {
                level: 3,
                name: testContribution.title,
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText(testContribution.description)
        ).toBeInTheDocument()
    })

    it('renders the contribution type', () => {
        render(
            <ContributionCard contribution={testContribution} />
        )

        expect(
            screen.getByText('Enhancement')
        ).toBeInTheDocument()
    })

    it('renders the contribution status', () => {
        render(
            <ContributionCard contribution={testContribution} />
        )

        expect(
            screen.getByText('In progress')
        ).toBeInTheDocument()
    })

    it('renders all associated technologies', () => {
        render(
            <ContributionCard contribution={testContribution} />
        )

        const technologies = screen.getByRole('list', {
            name: 'Technologies',
        })

        expect(
            within(technologies).getAllByRole('listitem')
        ).toHaveLength(2)

        testContribution.technologies.forEach((technology) => {
            expect(
                within(technologies).getByText(technology)
            ).toBeInTheDocument()
        })
    })
    it('renders the repository link', () => {
    render(
        <ContributionCard contribution={testContribution} />
    )

    expect(
        screen.getByRole('link', {
            name: 'Repository',
        })
    ).toHaveAttribute(
        'href',
        testContribution.repositoryUrl
    )
})

it('renders the issue link when provided', () => {
    render(
        <ContributionCard contribution={contributionWithIssue} />
    )

    expect(
        screen.getByRole('link', {
            name: 'View Issue',
        })
    ).toHaveAttribute(
        'href',
        contributionWithIssue.issueUrl
    )
})

it('does not render an unavailable issue link', () => {
    render(
        <ContributionCard contribution={testContribution} />
    )

    expect(
        screen.queryByRole('link', {
            name: 'View Issue',
        })
    ).not.toBeInTheDocument()
})

it('renders the pull request link when provided', () => {
    render(
        <ContributionCard contribution={contributionWithPullRequest} />
    )

    expect(
        screen.getByRole('link', {
            name: 'Pull Request',
        })
    ).toHaveAttribute(
        'href',
        contributionWithPullRequest.pullRequestUrl
    )
})

it('does not render an unavailable pull request link', () => {
    render(
        <ContributionCard contribution={testContribution} />
    )

    expect(
        screen.queryByRole('link', {
            name: 'Pull Request',
        })
    ).not.toBeInTheDocument()
})

it('renders all available contribution links', () => {
    render(
        <ContributionCard contribution={contributionWithPullRequest} />
    )

    expect(
        screen.getAllByRole('link')
    ).toHaveLength(3)
})

it('opens external contribution links securely', () => {
    render(
        <ContributionCard contribution={contributionWithPullRequest} />
    )

    screen.getAllByRole('link').forEach((link) => {
        expect(link).toHaveAttribute('target', '_blank')

        expect(link).toHaveAttribute(
            'rel',
            expect.stringMatching(/\bnoopener\b/)
        )

        expect(link).toHaveAttribute(
            'rel',
            expect.stringMatching(/\bnoreferrer\b/)
        )
    })
})
})
