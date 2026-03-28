import SectionHeader from './SectionHeader'
import { projects } from '../data/constants'
import { initialsFrom } from '../utils/helpers'

const ProjectCard = ({ project }) => (
    <div className={`project-card reveal ${project.featured ? 'featured' : ''}`}>
        <div className="project-header">
            <div className="project-icon">{initialsFrom(project.title)}</div>
            <span className={`project-badge badge-${project.badgeType || 'perso'}`}>{project.badge}</span>
        </div>
        <div className="project-body">
            <div className="project-title">{project.title}</div>
            <p className="project-desc">{project.description}</p>
            <ul className="project-features">
                {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                ))}
            </ul>
            <div className="project-stack">
                {project.stack.map((tech) => (
                    <span className="stack-tag" key={tech}>{tech}</span>
                ))}
            </div>
        </div>
        <div className="project-footer">
            {project.links.map((link) => (
                <a className="project-link" key={link.href} href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                </a>
            ))}
        </div>
    </div>
)

const Projects = () => (
    <section id="projets">
        <div className="container">
            <SectionHeader
                tag="Projets"
                title="Ce que j'ai <span>construit</span>"
                desc="Des projets concrets allant de la messagerie temps réel à la génération de documents intelligents."
            />
            <div className="projects-grid">
                {projects.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                ))}
            </div>
        </div>
    </section>
)

export default Projects
