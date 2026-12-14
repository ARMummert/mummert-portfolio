import type {Project} from '../types/project'
import oversightDashboard from '../../src/assets/images/projects/oversight-ics/oversight-ui.svg'


export const projects: Project [] = [
    {
        id: 'arcane-archive',
        title: 'Arcane Archive',
        category: 'Software Engineering',
        description: 'A full-stack mobile application for Magic: The Gathering Players, focused on card discovery, ' +
            'collection management, deck building, and game tracking.',
        status: 'In development',
        technologies: [
            'React Native',
            'Expo',
            'TypeScript',
            'Python',
            'FastAPI',
            'PostgreSQL',
            'SQLAlchemy',
            'Docker',
            'Redis'
        ],
        repositoryURL: 'https://github.com/USERNAME/REPOSITORY',
        documentationURL: 'https://arcane-archive.com',
        demoURL: 'https://www.example.com/demo',
    },
    {
        id: 'oversight-ics',
        image: {
            src: oversightDashboard,
            alt: 'Oversight Dashboard',
        },
        title: 'Oversight ICS',
        category: 'Software Systems Engineering',

        description:
            'An industrial reliability system exploring intelligent monitoring, anomaly detection, predictive failover, and human-supervised decision-making within industrial control environments.',

        status: 'Ongoing',

        technologies: [
            'Python',
            'NATS JetStream',
            'Apache Flink',
            'LangGraph',
            'TimescaleDB',
            'Redis',
            'OPC UA',
            'Modbus',
            'Docker',
        ],
    },
    {
        id: 'windows-server-lab',
        title: 'Windows Server Administration Laboratory',
        category: 'Information Technology',
        status: 'Ongoing',

        description:
            'A virtualized laboratory environment for developing practical skills in domain administration, ' +
            'network configuration, access management, and systems security.',

        technologies: [
            'Windows Server',
            'Active Directory',
            'Group Policy',
            'DNS',
            'Linux',
            'KVM',
        ],
    }
]