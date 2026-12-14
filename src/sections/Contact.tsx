import {
    Mail,
    BriefcaseBusiness,
    GitBranch,
    MapPin,
    ArrowUpRight,
} from 'lucide-react'

import SectionHeader from '../components/ui/SectionHeader'
import { profile } from '../data/profile'

import styles from './Contact.module.css'

const contactMethods = [
    {
        id: 'email',
        title: 'Email',
        description: 'Get in touch directly',
        href: `mailto:${profile.email}`,
        icon: Mail,
        external: false,
    },
    {
        id: 'linkedin',
        title: 'LinkedIn',
        description: 'Connect with me professionally',
        href: profile.links.linkedin,
        icon: BriefcaseBusiness,
        external: true,
    },
    {
        id: 'github',
        title: 'GitHub',
        description: 'Explore my projects and source code',
        href: profile.links.github,
        icon: GitBranch,
        external: true,
    },
]

export default function Contact() {
    return (
        <section
            id="contact"
            className={styles.contact}
            aria-labelledby="contact-heading"
        >
            <div className={styles.container}>

                <SectionHeader
                    id="contact-heading"
                    eyebrow="07 / Get in Touch"
                    title="Contact"
                    description="I'm open to software engineering opportunities, technical collaboration, and conversations about building reliable systems."
                />

                <div className={styles.contactGrid}>

                    {contactMethods.map((method) => {
                        const Icon = method.icon

                        return (
                            <a
                                key={method.id}
                                href={method.href}
                                className={styles.contactCard}
                                target={
                                    method.external
                                        ? '_blank'
                                        : undefined
                                }
                                rel={
                                    method.external
                                        ? 'noopener noreferrer'
                                        : undefined
                                }
                                aria-labelledby={`contact-${method.id}-title`}
                                aria-describedby={`contact-${method.id}-description`}
                            >
                                <div
                                    className={styles.iconContainer}
                                    aria-hidden="true"
                                >
                                    <Icon
                                        size={24}
                                        strokeWidth={1.75}
                                    />
                                </div>

                                <div className={styles.contactDetails}>

                                    <h3
                                        id={`contact-${method.id}-title`}
                                        className={styles.contactTitle}
                                    >
                                        {method.title}
                                    </h3>

                                    <p
                                        id={`contact-${method.id}-description`}
                                        className={styles.contactDescription}
                                    >
                                        {method.description}
                                    </p>

                                </div>

                                <ArrowUpRight
                                    className={styles.arrowIcon}
                                    size={20}
                                    aria-hidden="true"
                                />

                            </a>
                        )
                    })}

                </div>

                <div className={styles.location}>
                    <MapPin
                        size={20}
                        aria-hidden="true"
                    />

                    <p>{profile.location}</p>
                </div>

            </div>
        </section>
    )
}
