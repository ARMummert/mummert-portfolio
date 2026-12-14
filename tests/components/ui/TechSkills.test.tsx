import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'

import TechSkills from '../../../src/components/ui/TechSkills'
import type { SkillCategory } from '../../../src/types/skill'

const testCategory: SkillCategory = {
    id: 'test-category',
    title: 'Programming Languages',
    skills: [
        'Python',
        'TypeScript',
        'JavaScript',
    ],
}

describe('TechSkills', () => {
    it('renders the skill category heading', () => {
        render(<TechSkills category={testCategory} />)

        expect(
            screen.getByRole('heading', {
                level: 3,
                name: 'Programming Languages',
            })
        ).toBeInTheDocument()
    })

    it('renders all skills in the category', () => {
        render(<TechSkills category={testCategory} />)

        expect(screen.getByText('Python'))
            .toBeInTheDocument()

        expect(screen.getByText('TypeScript'))
            .toBeInTheDocument()

        expect(screen.getByText('JavaScript'))
            .toBeInTheDocument()
    })

    it('renders the correct number of skills', () => {
        render(<TechSkills category={testCategory} />)

        expect(
            screen.getAllByRole('listitem')
        ).toHaveLength(3)
    })

    it('renders the skills within an accessible list', () => {
        render(<TechSkills category={testCategory} />)

        const skillList = screen.getByRole('list', {
            name: 'Programming Languages skills',
        })

        expect(
            within(skillList).getAllByRole('listitem')
        ).toHaveLength(3)
    })
})