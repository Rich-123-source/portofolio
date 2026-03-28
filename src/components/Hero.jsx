import { stats, profilePhoto } from '../data/constants'

const Hero = () => (
    <section id="hero" className="hero-banner">
        <div className="hero-overlay" />
        <div className="hero-content">
            <div className="hero-left">
                <div className="hero-meta">
                    <span className="hero-brand">Tchassema Abalakata</span>
                    <a className="hero-outline" href="#contact">Book a meeting</a>
                </div>
                <h1>
                    Tchassema Abalakata
                </h1>
                <p className="hero-lead">
                    Développeur back-end passionné par les APIs robustes, le temps réel et les données. Je t'aide à faire passer
                    tes produits de l'idée à un système fiable, sécurisé et prêt pour la croissance.
                </p>
                <div className="hero-actions">
                    <a href="#contact" className="btn-hero">Prendre rendez-vous</a>
                    <a href="#projets" className="btn-ghost">Voir mes projets</a>
                </div>
                <div className="hero-metrics">
                    <div className="metric-row values">
                        {stats.map((stat) => (
                            <span key={stat.label} className="metric-value">{stat.value}</span>
                        ))}
                    </div>
                    <div className="metric-row labels">
                        {stats.map((stat) => (
                            <span key={stat.label} className="metric-label">{stat.label}</span>
                        ))}
                    </div>
                </div>
            </div>
            <div className="hero-right">
                <div className="portrait-frame">
                    <div className="portrait-glow" />
                    <img src={profilePhoto} alt="Richard Tchassema" className="portrait-img" />
                </div>
            </div>
        </div>
    </section>
)

export default Hero
