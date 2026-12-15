import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'

import Contact from '../../../src/sections/Contact'
import { profile } from '../../../src/data/profile'

describe('Contact', () => {
    it('renders the contact section', () => {
        render(<Contact />)

        expect(
            screen.getByRole('region', {
                name: 'Contact',
            })
        ).toHaveAttribute('id', 'contact')
    })

    it('renders the email contact link', () => {
        render(<Contact />)

        expect(
            screen.getByRole('link', {
                name: 'Email',
            })
        ).toHaveAttribute(
            'href',
            `mailto:${profile.email}`
        )
    })

    it('renders the LinkedIn profile link', () => {
        render(<Contact />)

        expect(
            screen.getByRole('link', {
                name: 'LinkedIn',
            })
        ).toHaveAttribute(
            'href',
            'https://www.linkedin.com/in/armummert'
        )
    })

    it('renders the GitHub profile link', () => {
        render(<Contact />)

        expect(
            screen.getByRole('link', {
                name: 'GitHub',
            })
        ).toHaveAttribute(
            'href',
            'https://github.com/armummert/'
        )
    })

    it('renders the geographic location', () => {
        render(<Contact />)

        expect(
            screen.getByText(profile.location)
        ).toBeInTheDocument()
    })

    it('opens external profile links securely', () => {
        render(<Contact />)

        const externalLinks = [
            screen.getByRole('link', { name: 'GitHub' }),
            screen.getByRole('link', { name: 'LinkedIn' }),
        ]

        externalLinks.forEach((link) => {
            expect(link).toHaveAttribute(
                'target',
                '_blank'
            )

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
