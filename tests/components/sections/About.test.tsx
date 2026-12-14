import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'

import About from '../../../src/sections/About'
import { about } from '../../../src/data/about'
import App from "../../../src/App";

describe('About', () => {
    it('renders the about me section', () => {
        render(<About />)

        expect(
            screen.getByRole('region', {
                name: 'About Me',
            })
        ).toHaveAttribute('id', 'about')
    })

    it('renders the about me biography', () => {
        render(<About />)

        about.biography.forEach((paragraph) => {
            expect(
                screen.getByText(paragraph)
            ).toBeInTheDocument()
        })
    })

    it('renders the engineering interests', () => {
        render(<About />)

        const interests = screen.getByRole('list', {
            name: 'Engineering Interests',
        })

        expect(
            within(interests).getAllByRole('listitem')
        ).toHaveLength(about.engineeringInterests.length)

        about.engineeringInterests.forEach((interest) => {
            expect(
                within(interests).getByText(interest)
            ).toBeInTheDocument()
        })
    })

    it('renders the personal interests', () => {
        render(<About />)

        const interests = screen.getByRole('list', {
            name: 'Beyond Engineering',
        })

        expect(
            within(interests).getAllByRole('listitem')
        ).toHaveLength(about.personalInterests.length)

        about.personalInterests.forEach((interest) => {
            expect(
                within(interests).getByText(interest)
            ).toBeInTheDocument()
        })
    })
})
