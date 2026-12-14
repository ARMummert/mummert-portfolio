import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'

import PracticeCard from '../../../src/components/ui/EngineeringPracticeCard'
import type { EngineeringPractice } from '../../../src/types/engineering-practice'

const testPractice: EngineeringPractice = {
    id: 'test-practice',
    title: 'Test-Driven Development',
    description: 'Developing software through incremental testing.',
    principles: [
        'Red–Green–Refactor',
        'Unit Testing',
        'Integration Testing',
    ],
}

describe('PracticeCard', () => {
    it('renders the engineering practice title', () => {
        render(<PracticeCard practice={testPractice} />)

        expect(
            screen.getByRole('heading', {
                level: 3,
                name: 'Test-Driven Development',
            })
        ).toBeInTheDocument()
    })

    it('renders the engineering practice description', () => {
        render(<PracticeCard practice={testPractice} />)

        expect(
            screen.getByText(
                'Developing software through incremental testing.'
            )
        ).toBeInTheDocument()
    })

    it('renders an accessible engineering principles list', () => {
        render(<PracticeCard practice={testPractice} />)

        expect(
            screen.getByRole('list', {
                name: 'Engineering principles',
            })
        ).toBeInTheDocument()
    })

    it('renders all engineering principles', () => {
        render(<PracticeCard practice={testPractice} />)

        const principles = screen.getByRole('list', {
            name: 'Engineering principles',
        })

        expect(
            within(principles).getAllByRole('listitem')
        ).toHaveLength(3)

        expect(
            within(principles).getByText('Red–Green–Refactor')
        ).toBeInTheDocument()

        expect(
            within(principles).getByText('Unit Testing')
        ).toBeInTheDocument()

        expect(
            within(principles).getByText('Integration Testing')
        ).toBeInTheDocument()
    })

    it('renders a named engineering practice article', () => {
        render(<PracticeCard practice={testPractice} />)

        expect(
            screen.getByRole('article', {
                name: 'Test-Driven Development',
            })
        ).toBeInTheDocument()
    })
})
