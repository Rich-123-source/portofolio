import SectionHeader from './SectionHeader'
import { aboutLinks, infoCards } from '../data/constants'
import { initialsFrom } from '../utils/helpers'

const About = () => (
    <section id="about">
        <div className="container">
            <SectionHeader tag="À propos" title="Qui suis-<span>je</span> ?" />
            <div className="about-grid">
                <div className="about-text">
                    <p>
                        Je suis <strong>Tchassema Abalakata</strong>, étudiant en 3ème année de Licence Professionnelle en Génie Logiciel à l'<strong>École Polytechnique de Lomé</strong>, Université de Lomé (Togo).
                    </p>
                    <p>
                        Passionné par le <strong>développement logiciel back-end</strong> et les <strong>bases de données décisionnelles</strong>, j'ai acquis une solide expérience pratique lors d'un stage de 6 mois chez <strong>Nitch-CORP</strong>, une startup innovante, où j'ai participé au développement de produits réels en environnement agile.
                    </p>
                    <p>
                        J'aime concevoir des <strong>APIs performantes</strong>, des architectures événementielles et des systèmes pensés pour la scalabilité. Je suis actuellement à la recherche d'un <strong>stage de fin d'études</strong> pour préparer mon mémoire.
                    </p>
                    <div className="about-links">
                        {aboutLinks.map((link) => (
                            <a className="about-link" href={link.href} key={link.href} target="_blank" rel="noreferrer">{link.label}</a>
                        ))}
                    </div>
                </div>
                <div className="info-cards">
                    {infoCards.map((card) => (
                        <div className="info-card reveal" key={card.label}>
                            <div className="info-icon">{initialsFrom(card.label)}</div>
                            <div className="info-content">
                                <div className="info-label">{card.label}</div>
                                <div className="info-value">{card.value}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
)

export default About
