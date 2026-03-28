import SectionHeader from './SectionHeader'
import { skills } from '../data/constants'

const Skills = () => (
    <section id="competences">
        <div className="container">
            <SectionHeader
                tag="Compétences"
                title="Ma <span>Stack</span> technique"
                desc="Les technologies et outils que j'utilise pour construire des systèmes robustes et performants."
            />
            <div className="skills-grid">
                {skills.map((skill) => (
                    <div className="skill-category reveal" key={skill.title}>
                        <div className="skill-cat-title">{skill.title}</div>
                        <div className="skill-tags">
                            {skill.tags.map((tag) => (
                                <span className="skill-tag" key={tag}>{tag}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
)

export default Skills
