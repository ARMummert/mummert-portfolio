import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'

import EngineeringPractices from '../../../src/sections/EngineeringPractices'

describe('EngineeringPractices', () => {
    it('renders all engineering practice cards', () => {
        render(<EngineeringPractices />)

        const expectedPractices = [
            'Test-Driven Development',
            'System Architecture',
            'Reliability & Resilience',
            'Continuous Integration & Deployment',
            'Clean Code & Design Principles',
            'Technical Documentation',
            'Security by Design',
            'Observability & Monitoring',
            'Version Control & Collaboration',
            'Requirements & System Modeling',
            'Performance & Scalability',
            'Continuous Improvement',
        ]

        expectedPractices.forEach((practice) => {
            expect(
                screen.getByRole('article', {
                    name: practice,
                })
            ).toBeInTheDocument()
        })

        expect(
            screen.getAllByRole('article')
        ).toHaveLength(expectedPractices.length)
    })

    it('renders the engineering practices introduction', () => {
        render(<EngineeringPractices />)

        expect(
            screen.getByText(
                'My approach to designing, developing, testing, and maintaining reliable software systems.'
            )
        ).toBeInTheDocument()
    })
})