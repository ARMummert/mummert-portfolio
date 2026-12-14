export type ProjectCategory =
    | 'Software Engineering'
    | 'Software Systems Engineering'
    | 'Information Technology'
    | 'Artificial Intelligence'
    | 'Open Source'

export type ProjectStatus =
    | 'Planned'
    | 'In development'
    | 'Ongoing'
    | 'Completed'
    | 'Maintained'

export interface Project {
    id: string
    title: string
    description: string
    category: ProjectCategory
    status: ProjectStatus
    technologies: string[]
    image?: ProjectImage
    repositoryURL?: string
    documentationURL?: string
    demoURL?: string
}

export interface ProjectImage {
    src: string
    alt: string
}