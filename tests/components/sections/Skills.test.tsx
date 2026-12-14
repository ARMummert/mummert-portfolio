import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Skills from '../../../src/sections/Skills'

describe('Skills', () => {
    it('renders the technical skills categories', () => {
        render(<Skills />)

        const expectedCategories = [
            'Programming Languages',
            'Frontend Development',
            'Backend Development',
            'Databases & Caching',
            'Messaging & Streaming',
            'Systems & Infrastructure',
            'Artificial Intelligence',
            'Industrial Control Systems',
            'Testing',
            'Architecture & Design',
            'Development Tools',
            'Documentation & Modeling',
        ]

        expectedCategories.forEach((category) => {
            expect(
                screen.getByRole('heading', {
                    level: 3,
                    name: category,
                })
            ).toBeInTheDocument()
        })
    })

    it('renders the technical skills introduction', () => {
        render(<Skills />)

        expect(
            screen.getByText(
                'Technologies, tools, and engineering disciplines I work with to build reliable software and resilient systems.'
            )
        ).toBeInTheDocument()
    })
})