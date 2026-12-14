import type { EngineeringPractice } from '../types/engineering-practice.ts'

export const practices: EngineeringPractice[] = [
    {
        id: 'test-driven-development',
        title: 'Test-Driven Development',
        description:
            'Developing reliable software through incremental testing, implementation, and refactoring.',
        principles: [
            'Red–Green–Refactor',
            'Unit Testing',
            'Integration Testing',
            'Regression Testing',
            'Behavior-Driven Assertions',
        ],
    },
    {
        id: 'system-architecture',
        title: 'System Architecture',
        description:
            'Designing maintainable software systems with clear boundaries, explicit responsibilities, and appropriate architectural patterns.',
        principles: [
            'Modular Monoliths',
            'Layered Architecture',
            'Event-Driven Architecture',
            'Separation of Concerns',
            'Architectural Trade-offs',
        ],
    },
    {
        id: 'reliability-resilience',
        title: 'Reliability & Resilience',
        description:
            'Considering system failure scenarios and designing mechanisms that improve reliability, recovery, and operational resilience.',
        principles: [
            'Fault Tolerance',
            'Failure Isolation',
            'Graceful Degradation',
            'Predictive Failover',
            'Recovery Strategies',
        ],
    },
    {
        id: 'continuous-integration-deployment',
        title: 'Continuous Integration & Deployment',
        description:
            'Automating software validation, production builds, and application deployments through repeatable development pipelines.',
        principles: [
            'GitHub Actions',
            'Automated Testing',
            'Quality Gates',
            'Reproducible Builds',
            'Continuous Deployment',
        ],
    },
    {
        id: 'clean-code-design',
        title: 'Clean Code & Design Principles',
        description:
            'Writing readable, maintainable, and extensible software through deliberate design decisions and continuous refactoring.',
        principles: [
            'SOLID',
            'DRY',
            'KISS',
            'YAGNI',
            'Dependency Injection',
            'Design Patterns',
        ],
    },
    {
        id: 'technical-documentation',
        title: 'Technical Documentation',
        description:
            'Documenting system requirements, architectural decisions, component interactions, and implementation details.',
        principles: [
            'Architecture Decision Records',
            'System Design Documentation',
            'API Documentation',
            'C4 Model',
            'Technical Diagrams',
        ],
    },
    {
        id: 'security-by-design',
        title: 'Security by Design',
        description:
            'Considering security throughout the system design and development lifecycle.',
        principles: [
            'Least Privilege',
            'Defense in Depth',
            'Authentication',
            'Authorization',
            'Zero Trust Principles',
        ],
    },
    {
        id: 'observability-monitoring',
        title: 'Observability & Monitoring',
        description:
            'Designing systems with visibility into operational behavior, performance, and potential failure conditions.',
        principles: [
            'Structured Logging',
            'Metrics',
            'Distributed Tracing',
            'Telemetry',
            'Anomaly Detection',
        ],
    },
    {
        id: 'version-control',
        title: 'Version Control & Collaboration',
        description:
            'Maintaining organized source control workflows that support traceability, incremental development, and code review.',
        principles: [
            'Git',
            'Feature Branches',
            'Conventional Commits',
            'Pull Requests',
            'Code Review',
        ],
    },
    {
        id: 'requirements-modeling',
        title: 'Requirements & System Modeling',
        description:
            'Translating functional and non-functional requirements into structured engineering designs and implementation plans.',
        principles: [
            'Functional Requirements',
            'Non-Functional Requirements',
            'Component Modeling',
            'Data Modeling',
            'Requirements Traceability',
        ],
    },
    {
        id: 'performance-scalability',
        title: 'Performance & Scalability',
        description:
            'Evaluating architectural trade-offs and designing systems with consideration for performance and resource utilization.',
        principles: [
            'Caching Strategies',
            'Asynchronous Processing',
            'Database Optimization',
            'Horizontal Scalability',
            'Resource Efficiency',
        ],
    },
    {
        id: 'continuous-improvement',
        title: 'Continuous Improvement',
        description:
            'Continuously evaluating and improving software quality, engineering processes, and technical knowledge.',
        principles: [
            'Refactoring',
            'Technical Debt Management',
            'Root Cause Analysis',
            'Architectural Evaluation',
            'Continuous Learning',
        ],
    },
]