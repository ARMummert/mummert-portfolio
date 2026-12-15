import ProjectCard from '../components/ui/ProjectCard'
import { projects } from '../data/projects'
import styles from './Projects.module.css'
import SectionHeader from '../components/ui/SectionHeader'
import layout from '../styles/Layout.module.css'

export default function Projects() {
    return (
        <section
            id="projects"
            className={`${layout.section} ${styles.projects}`}
            aria-labelledby="projects-heading"
        >
            <div className={layout.container}>

                <div className={layout.container}>

                <SectionHeader
                    id="projects-heading"
                    eyebrow="02 / My Work"
                    title="Featured Projects"
                    description="Exploring software engineering, systems architecture, and information technology through practical engineering projects."
                />

                <div className={styles.projectGrid}>
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}
                </div>
                </div>
            </div>
        </section>
    )
}