import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '../../src/App'

describe('App', () => {
  it('displays the portfolio owner name', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Amy Mummert',
      })
    ).toBeInTheDocument()
  })

  it('renders the main content', () => {
    render(<App />)

    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('renders the header', () => {
      render(<App />)

      expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('renders the primary navigation', () => {
    render(<App />)

    expect(
        screen.getByRole('navigation', {
            name: 'Primary navigation',
        })
    ).toBeInTheDocument()
})
    it('renders the footer landmark', () => {
    render(<App />)

    expect(
        screen.getByRole('contentinfo')
    ).toBeInTheDocument()
})
    it('renders a skip-to-content link', () => {
    render(<App />)

    const skipLink = screen.getByRole('link', {
        name: 'Skip to main content',
    })

    expect(skipLink).toBeInTheDocument()
    expect(skipLink).toHaveAttribute('href', '#main-content')

    expect(screen.getByRole('main'))
        .toHaveAttribute('id', 'main-content')
})
    it('renders the hero section', () => {
    render(<App />)

    expect(
        screen.getByRole('region', {
            name: 'Amy Mummert',
        })
    ).toBeInTheDocument()
})
    it('renders the Project section', () => {
        render(<App />)
        const projectSection = screen.getByRole('region', {
            name: 'Featured Projects',
        })

        expect(projectSection).toBeInTheDocument()
        expect(projectSection).toHaveAttribute('id', 'projects')
    })
    it('renders the technical skills section', () => {
        render(<App />)

        const skillsSection = screen.getByRole('region', {
            name: 'Technical Skills',
        })

        expect(skillsSection).toBeInTheDocument()
        expect(skillsSection).toHaveAttribute('id', 'skills')
    })
    it('renders the engineering practices section', () => {
        render(<App />)

        const practicesSection = screen.getByRole('region', {
            name: 'Engineering Practices',
        })

        expect(practicesSection).toBeInTheDocument()
        expect(practicesSection).toHaveAttribute('id', 'practices')
    })
    it('renders the open-source contributions section', () => {
        render(<App />)

        const contributionsSection = screen.getByRole('region', {
            name: 'Open-Source Contributions',
        })

        expect(contributionsSection).toBeInTheDocument()

        expect(contributionsSection).toHaveAttribute(
            'id',
            'open-source'
        )
    })
})
