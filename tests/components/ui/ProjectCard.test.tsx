import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import ProjectCard from '../../../src/components/ui/ProjectCard'
import type { Project } from '../../../src/types/project'

const testProject: Project = {
    id: 'test-project',
    title: 'Test Project',
    description: 'An example engineering project.',
    category: 'Software Engineering',
    status: 'In development',
    technologies: [
        'React',
        'TypeScript',
        'Python',
    ],
}

const ProjectWithRepository: Project = {
    ...testProject,
    repositoryURL: 'https://github.com/example/test-project',
}

const ProjectWithDocumentation: Project = {
    ...testProject,
    documentationURL: 'https://example.com/docs/test-project',
}

const projectWithDemo: Project = {
    ...testProject,
    demoURL: 'https://example.com/demo/test-project',
}

const projectWithImage: Project = {
    ...testProject,
    image: {
        src: '/images/projects/test-project.webp',
        alt: 'Architecture diagram of the test project',
    },
}

describe('ProjectCard', () => {
    it('renders the project title and description', () => {
        render(<ProjectCard project={testProject} />)

        expect(
            screen.getByRole('heading', {
                level: 3,
                name: 'Test Project',
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText('An example engineering project.')
        ).toBeInTheDocument()
    })

    it('displays the project category and status', () => {
        render(<ProjectCard project={testProject} />)

        expect(
            screen.getByText('Software Engineering')
        ).toBeInTheDocument()

        expect(
            screen.getByText('In development')
        ).toBeInTheDocument()
    })

    it('displays the project technologies', () => {
        render(<ProjectCard project={testProject} />)

        const technologies = screen.getByRole('list', {
            name: 'Technologies',
        })

        expect(
            within(technologies).getAllByRole('listitem')
        ).toHaveLength(3)

        expect(
            within(technologies).getByText('React')
        ).toBeInTheDocument()

        expect(
            within(technologies).getByText('TypeScript')
        ).toBeInTheDocument()

        expect(
            within(technologies).getByText('Python')
        ).toBeInTheDocument()
    })
    it('renders the repository link when provided', () => {
        render(<ProjectCard project={ProjectWithRepository} />)

        expect(
            screen.getByRole('link', {
                name: 'Source Code',
            })
        ).toHaveAttribute(
            'href',
            'https://github.com/example/test-project'
        )
        const repositoryLink = screen.getByRole('link', {
            name: 'Source Code',
        })
        expect(repositoryLink).toHaveAttribute(
        'target',
        '_blank'
        )

        expect(repositoryLink).toHaveAttribute(
            'rel',
            expect.stringMatching(/\bnoopener\b/)
        )

        expect(repositoryLink).toHaveAttribute(
            'rel',
            expect.stringMatching(/\bnoreferrer\b/)
        )
    })
    it('Does not render the repository link when not provided', () => {
        render(<ProjectCard project={testProject} />)

        expect(
            screen.queryByRole('link', {
                name: 'Source Code',
                })
            ).not.toBeInTheDocument()
    })
    it('renders the documentation link when provided', () => {
        render(<ProjectCard project={ProjectWithDocumentation}/>)

        expect(
            screen.getByRole('link', {
                name: 'Documentation',
            })
        ).toBeInTheDocument()
    })
    it('renders the correct documentation link', () => {
        render(<ProjectCard project={ProjectWithDocumentation}/>)

        expect(
            screen.getByRole('link', {
                name: 'Documentation',
            })
        ).toHaveAttribute(
            'href',
            'https://example.com/docs/test-project'
        )
    })
    it('opens the documentation link securely in a new tab', () => {
        render(<ProjectCard project={ProjectWithDocumentation}/>)

        const documentationLink = screen.getByRole('link', {
            name: 'Documentation',
        })
        expect(
            documentationLink
        ).toHaveAttribute(
            'target',
            '_blank'
        )
        expect(
            documentationLink
        ).toHaveAttribute(
            'rel',
            expect.stringMatching(/\bnoopener\b/)
        )

        expect(
            documentationLink
        ).toHaveAttribute(
            'rel',
            expect.stringMatching(/\bnoreferrer\b/)
        )
    })
    it('does not render a documentation link when not provided', () => {
        render(<ProjectCard project={testProject}/>)

        expect(
            screen.queryByRole('link', {
                name: 'Documentation',
                })
            ).not.toBeInTheDocument()
    })
    it('renders the demo link when provided', () => {
        render(<ProjectCard project={projectWithDemo} />)

        expect(
            screen.getByRole('link', {
                name: 'Live Demo',
            })
        ).toBeInTheDocument()
    })
    it('renders the correct demo link destination', () => {
    render(<ProjectCard project={projectWithDemo} />)

        expect(
            screen.getByRole('link', {
                name: 'Live Demo',
            })
        ).toHaveAttribute(
            'href',
            'https://example.com/demo/test-project'
        )
    })
    it('opens the demo link securely in a new tab', () => {
        render(<ProjectCard project={projectWithDemo} />)

        const demoLink = screen.getByRole('link', {
            name: 'Live Demo',
        })

        expect(demoLink).toHaveAttribute(
            'target',
            '_blank'
        )

        expect(demoLink).toHaveAttribute(
            'rel',
            expect.stringMatching(/\bnoopener\b/)
        )

        expect(demoLink).toHaveAttribute(
            'rel',
            expect.stringMatching(/\bnoreferrer\b/)
        )
    })
    it('does not render a demo link when unavailable', () => {
        render(<ProjectCard project={testProject} />)

        expect(
            screen.queryByRole('link', {
                name: 'Live Demo',
            })
        ).not.toBeInTheDocument()
    })
    it('renders the project image when provided', () => {
        render(<ProjectCard project={projectWithImage} />)

        expect(
            screen.getByRole('img', {
                name: 'Architecture diagram of the test project',
            })
        ).toBeInTheDocument()
    })
    it('renders the correct project image source', () => {
        render(<ProjectCard project={projectWithImage} />)

        expect(
            screen.getByRole('img')
        ).toHaveAttribute(
            'src',
            '/images/projects/test-project.webp'
        )
    })
    it('provides accessible project image alternative text', () => {
        render(<ProjectCard project={projectWithImage} />)

        expect(
            screen.getByRole('img')
        ).toHaveAttribute(
            'alt',
            'Architecture diagram of the test project'
        )
    })
    it('does not render a project image when unavailable', () => {
        render(<ProjectCard project={testProject} />)

        expect(
            screen.queryByRole('img')
        ).not.toBeInTheDocument()
    })
    it('enables lazy loading for the project image', () => {
        render(<ProjectCard project={projectWithImage} />)

        expect(
            screen.getByRole('img')
        ).toHaveAttribute('loading', 'lazy')
    })
})
