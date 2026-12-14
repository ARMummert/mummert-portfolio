import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Hero from '../../../src/components/layout/Hero'

describe('Hero', () => {
    it('displays the professional title', () => {
        render(<Hero />)

        expect(
            screen.getByText('Software Engineer')
        ).toBeInTheDocument()
    })

    it('displays the professional introduction', () => {
        render(<Hero />)

        expect(
            screen.getByText(
                'Building reliable software and resilient systems that solve meaningful, real-world problems.'
            )
        ).toBeInTheDocument()
    })

    it('displays the location', () => {
        render(<Hero />)

        expect(
            screen.getByText('Longview, Washington')
        ).toBeInTheDocument()
    })
    it('describes the hero section text', () => {
        render(<Hero />)

        expect(
            screen.getByRole('link', {
                name: 'Explore My Work',
            })
        ).toHaveAttribute('href', '#projects')
    })
    it('renders the resume download link', () => {
        render(<Hero />)

        const resumeLink = screen.getByRole('link', {
            name: 'Download Résumé',
        })

        expect(resumeLink).toHaveAttribute(
            'href',
            `${import.meta.env.BASE_URL}documents/MummertResume.pdf`
        )
        expect(resumeLink).toHaveAttribute(
            'download'
        )
    })
    it.each([
        ['GitHub', 'https://github.com/armummert/'],
        ['LinkedIn', 'https://www.linkedin.com/in/armummert'],
        ['Email', 'mailto:armummert4@gmail.com'],
    ]) ('renders the $s link with href %s', (label, href) => {
        render(<Hero/>)

        expect(screen.getByRole('link', { name: label })
        ).toHaveAttribute('href', href)
    })
})