export type ContributionType =
    | 'Bug Fix'
    | 'Enhancement'
    | 'Documentation'
    | 'Testing'
    | 'Refactoring'
    | 'Performance'
    | 'Security'
    | 'Accessibility'

export type ContributionStatus =
    | 'Investigating'
    | 'In progress'
    | 'Submitted'
    | 'Under review'
    | 'Changes requested'
    | 'Merged'
    | 'Closed'

export interface Contribution {
    id: string
    repository: string
    title: string
    description: string
    type: ContributionType
    status: ContributionStatus
    technologies: string[]
    repositoryUrl: string
    issueUrl?: string
    pullRequestUrl?: string
}
