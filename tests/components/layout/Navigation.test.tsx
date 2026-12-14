import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Navigation from '../../../src/components/layout/Navigation'

describe('Navigation', () => {
    it('renders all primary navigation links', () => {
        render(<Navigation />)

        expect(
            screen.getByRole('link', { name: 'Home' })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('link', { name: 'Projects' })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('link', { name: 'Skills' })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('link', { name: 'Experience' })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('link', { name: 'About' })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('link', { name: 'Contact' })
        ).toBeInTheDocument()
    })
    it.each([
    ['Home', '#home'],
    ['Projects', '#projects'],
    ['Skills', '#skills'],
    ['Experience', '#experience'],
    ['About', '#about'],
    ['Contact', '#contact'],
])('renders the %s link with destination %s', (label, href) => {
    render(<Navigation />)

    expect(
        screen.getByRole('link', { name: label })
    ).toHaveAttribute('href', href)
})
})