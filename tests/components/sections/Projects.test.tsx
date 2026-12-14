import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Projects from '../../../src/sections/Projects'

describe('Projects', () => {
    it('renders the featured project cards', () => {
        render(<Projects />)

        expect(
            screen.getByRole('article', {
                name: 'Arcane Archive',
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('article', {
                name: 'Oversight ICS',
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('article', {
                name: 'Windows Server Administration Laboratory',
            })
        ).toBeInTheDocument()
    })
})