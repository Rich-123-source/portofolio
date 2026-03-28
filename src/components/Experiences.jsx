import SectionHeader from './SectionHeader'
import { experiences } from '../data/constants'
import { leadingChars } from '../utils/helpers'

const ExperienceCard = ({ experience }) => (
    <div className={`exp-card reveal ${experience.fullWidth ? 'full-width' : ''}`}>
        <div className="exp-icon">{leadingChars(experience.title)}</div>
        <div className="exp-title">{experience.title}</div>
        <div className="exp-org">{experience.org}</div>
        <p className="exp-desc">{experience.description}</p>
        <div className="exp-tags">
            {experience.tags.map((tag) => (
                <span className="exp-tag" key={tag}>{tag}</span>
            ))}
        </div>
        {experience.resources?.length ? (
            <div className="exp-resources">
                {experience.resources.map((res) => (
                    <a className="exp-resource" key={res.href} href={res.href} target="_blank" rel="noreferrer">
                        {res.type === 'pdf' ? 'PDF' : 'Lien'} · {res.label}
                    </a>
                ))}
            </div>
        ) : null}
        {experience.gallery?.length ? (
            <div className="exp-gallery">
                {experience.gallery.map((item) => (
                    <figure key={item.src}>
                        <img src={item.src} alt={item.caption || experience.title} />
                        {item.caption ? <figcaption>{item.caption}</figcaption> : null}
                    </figure>
                ))}
            </div>
        ) : null}
    </div>
)

const Experiences = () => (
    <section id="experiences">
        <div className="container">
            <SectionHeader
                tag="Expériences"
                title="Au-delà du <span>code</span>"
                desc="Des expériences qui forgent un développeur complet : technique, humain et citoyen."
            />
            <div className="exp-grid">
                {experiences.map((experience) => (
                    <ExperienceCard key={experience.title} experience={experience} />
                ))}
            </div>
        </div>
    </section>
)

export default Experiences
