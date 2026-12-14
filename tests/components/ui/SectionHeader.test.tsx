import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import SectionHeader from '../../../src/components/ui/SectionHeader'

const testProps = {
    id: 'test-heading',
    eyebrow: '01 / Test Section',
    title: 'Test Section',
    description: 'An example section description.',
}

describe('SectionHeader', () => {
    it('renders the section heading', () => {
        render(<SectionHeader {...testProps} />)

        expect(
            screen.getByRole('heading', {
                level: 2,
                name: 'Test Section',
            })
        ).toBeInTheDocument()
    })

    it('assigns the correct heading identifier', () => {
        render(<SectionHeader {...testProps} />)

        expect(
            screen.getByRole('heading', {
                name: 'Test Section',
            })
        ).toHaveAttribute('id', 'test-heading')
    })

    it('renders the section eyebrow', () => {
        render(<SectionHeader {...testProps} />)

        expect(
            screen.getByText('01 / Test Section')
        ).toBeInTheDocument()
    })

    it('renders the section description when provided', () => {
        render(<SectionHeader {...testProps} />)

        expect(
            screen.getByText('An example section description.')
        ).toBeInTheDocument()
    })

    it('renders the section without a description', () => {
        render(
            <SectionHeader
                id="test-heading"
                eyebrow="01 / Test Section"
                title="Test Section"
            />
        )

        expect(
            screen.getByRole('heading', {
                name: 'Test Section',
            })
        ).toBeInTheDocument()

        expect(
            screen.queryByText('An example section description.')
        ).not.toBeInTheDocument()
    })
})