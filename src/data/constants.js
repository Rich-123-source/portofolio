const email = 'richardtchassema1@gmail.com'
const phone = '+22892083849'
const profilePhoto = '/photo_passport.jpg'

export const navLinks = [
    { id: 'about', label: 'À propos' },
    { id: 'competences', label: 'Compétences' },
    { id: 'projets', label: 'Projets' },
    { id: 'experiences', label: 'Expériences' },
    { id: 'formation', label: 'Formation' },
    { id: 'contact', label: 'Contact' },
]

export const stats = [
    { label: 'Projets', value: '5+' },
    { label: 'Expérience', value: '6 mois' },
    { label: 'Licence GL', value: '3Annee' },
    { label: 'Hackathon', value: '1' },
]

export const aboutLinks = [
    { label: 'GitHub', href: 'https://github.com/Rich-123-source' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/richardtchassema' },
    { label: 'Email', href: `mailto:${email}` },
]

export const infoCards = [
    { label: 'Formation', value: "Licence GL — École Polytechnique de Lomé" },
    { label: 'Localisation', value: 'Lomé, Togo' },
    { label: 'Disponibilité', value: "Stage de fin d'études — 2025/2026" },
    { label: 'Langues', value: 'Français · Anglais · Éwé · Kabyé' },
    { label: 'Spécialité', value: 'Back-end · API REST · Temps réel · Data' },
]

export const skills = [
    { title: 'Langages', tags: ['Java', 'Jakarta EE', 'Java 21', 'HTML', 'CSS'] },
    {
        title: 'Frameworks',
        tags: ['Spring Boot', 'Spring Data JPA', 'Jax rs', 'Hibernate', 'React'],
    },
    { title: 'Bases de données', tags: ['PostgreSQL', 'MySQL', 'SQL Server', 'Data Warehouse'] },
    { title: 'DevOps & Outils', tags: ['Docker', 'Docker Compose', 'GitHub', 'GitLab', 'MinIO', 'Maven', "Ant"] },
    { title: 'Documentation & API', tags: ['Swagger / OpenAPI', 'SpringDoc', 'REST API', 'Postman'] },
    { title: 'Soft Skills', tags: ['Leadership', 'Travail en équipe', 'Agilité', 'Communication', 'Initiative'] },
]

export const projects = [
    {
        title: 'Titan Chat',
        badge: 'Stage · Nitch-CORP',
        badgeType: 'stage',
        featured: true,
        description:
            'Application de messagerie instantanée moderne avec appels audio/vidéo, gestion de groupes et partage de fichiers.',
        features: [
            'Messagerie en temps réel via WebSocket (STOMP)',
            'Appels audio/vidéo privés et de groupe avec WebRTC',
            'Gestion de groupes avec rôles et permissions',
            'Partage de fichiers multimédias via MinIO',
            'Notifications en temps réel',
            'API REST documentée avec Swagger/OpenAPI',
        ],
        stack: ['Spring Boot 3.5.6', 'Java 17+', 'PostgreSQL 14+', 'WebSocket', 'WebRTC', 'MinIO', 'Hibernate 6.6', 'Swagger'],
        links: [{ label: 'Code source', href: 'https://github.com/Rich-123-source' }],
    },
    {
        title: 'Titan Marketplace',
        badge: 'Stage · Nitch-CORP',
        badgeType: 'stage',
        description: 'Plateforme marketplace multi-domaines : gestion de commandes restaurant et achat/vente immobilier.',
        features: [
            'Refactorisation des modules Food & Event',
            'API REST avec Java Spring Boot',
            'Système de messagerie interne intégré',
            'Déploiement avec Docker Compose',
            'Gestion des images via MinIO',
        ],
        stack: ['Spring Boot', 'Java', 'Docker Compose', 'MinIO', 'PostgreSQL'],
        links: [{ label: 'Code source', href: 'https://github.com/Rich-123-source' }],
    },
    {
        title: 'InteliDoc',
        badge: 'Projet personnel',
        badgeType: 'perso',
        description:
            'Application full-stack de gestion et génération de documents juridiques, administratifs et d\u2019entreprise à partir de modèles prédéfinis.',
        features: [
            'Génération depuis modèles avec formulaire dynamique',
            'Prévisualisation + téléchargement Word / PDF',
            'Partage collaboratif et notifications',
            'Stockage sécurisé des fichiers via MinIO',
        ],
        stack: ['Spring Boot 4.0.2', 'Java 21', 'React', 'PostgreSQL 16', 'MinIO', 'Docker', 'Swagger'],
        links: [{ label: 'Code source', href: 'https://github.com/Rich-123-source' }],
    },
    {
        title: 'SOPHIA',
        badge: 'Projet personnel',
        badgeType: 'perso',
        description: 'Système complet de gestion de paiements scolaires avec génération automatique de reçus PDF.',
        features: [
            'CRUD élèves avec matricule auto-généré',
            'Gestion des paiements + numérotation automatique',
            'Génération asynchrone de PDFs (75% plus rapide)',
            'Recherche par nom, matricule, sexe',
        ],
        stack: ['Spring Boot', 'Java', 'PostgreSQL', 'PDF Generation', 'REST API'],
        links: [{ label: 'Code source', href: 'https://github.com/Rich-123-source' }],
    },
    {
        title: 'Distrisys — Système Décisionnel',
        badge: 'TP Académique',
        badgeType: 'academic',
        description:
            "Mise en place d'un entrepôt de données et d'un cube OLAP pour une société fictive de distribution d'électroménager.",
        features: [
            'Modélisation dimensionnelle (approche Kimball)',
            'Entrepôt de données DistrisysDW sous SQL Server 2012',
            'Cube OLAP avec SSAS — groupe de mesures Facture',
            'Exploration via SSDT/SSMS + intégration Excel / Reporting Services',
        ],
        stack: ['SQL Server 2012', 'SSAS', 'SSIS', 'SSMS', 'Visual Studio SSDT', 'OLAP', 'Data Warehouse', 'Kimball'],
        links: [{ label: 'Code source', href: 'https://github.com/Rich-123-source' }],
    },
]

export const experiences = [
    {
        title: 'GAIA 2025 Incubation Challenge — Finaliste (GAIAthon \u201925)',
        org: 'Edenway Foundation \u00b7 Geo-Africa Incubator \u00b7 Universit\u00e9 de Lom\u00e9',
        description:
            "Finaliste shortlist\u00e9 du GAIAthon '25, challenge d'innovation et d'entrepreneuriat technologique en Afrique. Valorisation de projets \u00e0 fort potentiel communautaire et \u00e9conomique.",
        tags: ['Innovation', 'Entrepreneuriat', 'GAIAthon', 'Impact'],
    },
    {
        title: "\u00c9cole Nationale sur la Gouvernance de l'Internet — Togo (Mai 2025)",
        org: 'Internet Society \u00b7 Chapitre Togolais',
        description:
            "Programme sur la gouvernance de l'Internet, la citoyennet\u00e9 num\u00e9rique et l\u2019\u00e9thique digitale. Comp\u00e9tences acquises : leadership num\u00e9rique, engagement citoyen en ligne, compréhension des enjeux de gouvernance.",
        tags: ['Gouvernance Internet', 'Citoyennet\u00e9', 'Leadership num\u00e9rique'],
    },
    {
        title: "Innovation Crunch Time \u2014 4\u00e8me \u00c9dition",
        org: "\u00c9cole Polytechnique de Lom\u00e9 \u00b7 Universit\u00e9 de Lom\u00e9 \u00b7 10-14 mars 2026",
        description:
            "Hackathon d'innovation organis\u00e9 par l'EPL. Notre \u00e9quipe a travaill\u00e9 sur le projet Foyer Apeli Connect\u00e9 & Intelligent : transformation d'un foyer biomasse en syst\u00e8me IoT + IA. D\u00e9veloppement d'une API REST (.NET), int\u00e9gration ESP32 avec capteurs de temp\u00e9rature et poids, assistant culinaire IA avec RAG et serveur MCP, dashboard temps r\u00e9el d\u00e9ploy\u00e9 sur apeli-elephant.me.",
        tags: ['IoT', 'Intelligence Artificielle', 'RAG', 'MCP', 'ESP32', 'Innovation', 'Travail en \u00e9quipe', 'API .NET', 'Temps r\u00e9el'],
        fullWidth: true,
    },
    {
        title: 'Camp de Formation Intensive — Leadership',
        org: 'Nehemiah Education / Compassion International Togo · Décembre 2024 & 2025',
        description:
            'Formation immersive sur le leadership, l\u2019entrepreneuriat, la citoyenneté et le vivre-ensemble (thème 2025 : Des jeunes leaders, des étincelles enflammées pour faire la différence).',
        tags: ['Leadership', 'Citoyenneté', 'Entrepreneuriat'],
    },
    {
        title: 'Stage — Développeur Back-end',
        org: 'Nitch-CORP (Startup) · Juillet – Décembre 2025',
        description:
            "Intégration dans l'équipe agile travaillant sur l'écosystème Titan (Chat + Marketplace). Contributions directes sur des produits réels.",
        tags: ['Agile', 'Spring Boot', 'Startup', 'Équipe internationale'],
    },
]

export const timeline = [
    {
        date: '2023 — 2026 (en cours)',
        title: 'Licence Professionnelle — Génie Logiciel',
        org: 'École Polytechnique de Lomé · Université de Lomé, Togo',
        description: 'Spécialisation en développement logiciel, bases de données, architectures système et ingénierie logicielle.',
    },
    {
        date: '2023',
        title: 'Baccalauréat Scientifique — Série C',
        org: 'Lycée du 2 Février, Lomé, Togo',
        description: 'Baccalauréat scientifique avec spécialité mathématiques.',
    },
    {
        date: 'Mars 2026',
        title: 'Crunch Time 4 — Hackathon Innovation',
        org: '\u00c9cole Polytechnique de Lom\u00e9',
        description: "Projet Foyer Apeli Connect\u00e9 & Intelligent : API REST .NET, ESP32 + capteurs IoT, assistant culinaire IA (RAG + MCP), dashboard d\u00e9ploy\u00e9 sur apeli-elephant.me.",
    },
    {
        date: 'Déc. 2024 & 2025',
        title: 'Formations Leadership & Citoyenneté',
        org: 'Nehemiah Education / Compassion International Togo',
        description: 'Leadership, entrepreneuriat social, intraprenariat et valeurs d\u2019excellence.',
    },
]

export const contactItems = [
    { label: 'Email', value: email, href: `mailto:${email}` },
    { label: 'Téléphone', value: '+228 92 08 38 49', href: `tel:${phone}` },
    { label: 'GitHub', value: 'github.com/Rich-123-source', href: 'https://github.com/Rich-123-source' },
    { label: 'LinkedIn', value: 'linkedin.com/in/richardtchassema', href: 'https://linkedin.com/in/richardtchassema' },
]

export { profilePhoto }
