import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'

import Navigation from '../../../src/components/layout/Navigation'

describe('Navigation', () => {
    it('renders all primary navigation links', () => {
        render(<Navigation />)

        expect(
            screen.getAllByRole('link')
        ).toHaveLength(5)
    })

    it.each([
        ['Home', '#home'],
        ['Projects', '#projects'],
        ['Skills', '#skills'],
        ['About', '#about'],
        ['Contact', '#contact'],
    ])('renders the %s link with destination %s', (label, href) => {
        render(<Navigation />)

        expect(
            screen.getByRole('link', { name: label })
        ).toHaveAttribute('href', href)
    })

    it('does not render links to deferred sections', () => {
        render(<Navigation />)

        const deferredSections = [
            'Experience',
            'Education',
            'Technical Writing',
        ]

        deferredSections.forEach((section) => {
            expect(
                screen.queryByRole('link', {
                    name: section,
                })
            ).not.toBeInTheDocument()
        })
    })

    it('marks Home as the initial active navigation link', () => {
        render(<Navigation />)

        expect(
            screen.getByRole('link', {
                name: 'Home',
            })
        ).toHaveAttribute('aria-current', 'location')
    })

    it('marks exactly one navigation link as active', () => {
        render(<Navigation />)

        expect(
            screen.getAllByRole('link', {
                current: 'location',
            })
        ).toHaveLength(1)
    })

    it('does not mark inactive navigation links as current', () => {
        render(<Navigation />)

        const inactiveLinks = [
            'Projects',
            'Skills',
            'About',
            'Contact',
        ]

        inactiveLinks.forEach((label) => {
            expect(
                screen.getByRole('link', {
                    name: label,
                })
            ).not.toHaveAttribute('aria-current')
        })
    })
})
