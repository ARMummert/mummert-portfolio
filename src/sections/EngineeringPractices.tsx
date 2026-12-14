import SectionHeader from '../components/ui/SectionHeader'
import PracticeCard from '../components/ui/EngineeringPracticeCard'
import { practices } from '../data/engineering-practices'
import styles from './EngineeringPractices.module.css'

export default function EngineeringPractices() {
    return (
        <section
            id="practices"
            className={styles.practices}
            aria-labelledby="practices-heading"
        >
            <div className={styles.container}>

                <SectionHeader
                    id="practices-heading"
                    eyebrow="04 / Engineering Philosophy"
                    title="Engineering Practices"
                    description="My approach to designing, developing, testing, and maintaining reliable software systems."
                />

                <div className={styles.practiceGrid}>
                    {practices.map((practice) => (
                        <PracticeCard
                            key={practice.id}
                            practice={practice}
                        />
                    ))}
                </div>

            </div>
        </section>
    )
}
