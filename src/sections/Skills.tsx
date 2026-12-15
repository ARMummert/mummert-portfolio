import TechSKills from '../components/ui/TechSkills'
import { skillCategories } from '../data/skills'
import styles from './Skills.module.css'
import SectionHeader from '../components/ui/SectionHeader'
import layout from '../styles/Layout.module.css'

export default function Skills() {
    return (
        <section
            id="skills"
            className={`${layout.section} ${styles.skills}`}
            aria-labelledby="skills-heading"
            tabIndex={-1}
        >
            <div className={layout.container}>

                <SectionHeader
                    id="skills-heading"
                    eyebrow="03 / Technical Expertise"
                    title="Technical Skills"
                    description="Technologies, tools, and engineering disciplines I work with to build reliable software and resilient systems."
                />

                <div className={styles.skillGrid}>
                    {skillCategories.map((category) => (
                        <TechSKills
                            key={category.id}
                            category={category}
                        />
                    ))}
                </div>

            </div>
        </section>
    )
}
