import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'

import OpenSourceContributions from '../../../src/sections/OpenSourceContributions'
import type { Contribution } from '../../../src/types/contribution'

const testContributions: Contribution[] = [
    {
        id: 'contribution-one',
        repository: 'example/project-one',
        title: 'Improve API response headers',
        description: 'Improve API response metadata.',
        type: 'Enhancement',
        status: 'In progress',
        technologies: ['TypeScript'],
        repositoryUrl: 'https://github.com/example/project-one',
    },
    {
        id: 'contribution-two',
        repository: 'example/project-two',
        title: 'Improve developer documentation',
        description: 'Clarify the installation process.',
        type: 'Documentation',
        status: 'Merged',
        technologies: ['Markdown'],
        repositoryUrl: 'https://github.com/example/project-two',
    },
]

describe('OpenSourceContributions', () => {
    it('renders all contribution cards', () => {
        render(
            <OpenSourceContributions
                contributions={testContributions}
            />
        )

        testContributions.forEach((contribution) => {
            expect(
                screen.getByRole('article', {
                    name: contribution.title,
                })
            ).toBeInTheDocument()
        })

        expect(
            screen.getAllByRole('article')
        ).toHaveLength(2)
    })

    it('renders an empty state when no contributions exist', () => {
        render(
            <OpenSourceContributions contributions={[]} />
        )

        expect(
            screen.getByText(
                'Open-source contributions will be added here as they develop.'
            )
        ).toBeInTheDocument()

        expect(
            screen.queryAllByRole('article')
        ).toHaveLength(0)
    })

    it('does not render the empty state when contributions exist', () => {
        render(
            <OpenSourceContributions
                contributions={testContributions}
            />
        )

        expect(
            screen.queryByText(
                'Open-source contributions will be added here as they develop.'
            )
        ).not.toBeInTheDocument()
    })

    it('renders the contributions introduction', () => {
        render(<OpenSourceContributions />)

        expect(
            screen.getByText(
                'Contributing to open-source software through problem-solving, code improvements, testing, and collaborative development.'
            )
        ).toBeInTheDocument()
    })
})
