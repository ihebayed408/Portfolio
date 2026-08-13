import type { AppId, Experience, LocalizedContent, Project } from '../types'

const appIds: AppId[] = ['about', 'experience', 'projects', 'skills', 'terminal', 'cv', 'contact', 'settings']

const experiencesEn: Experience[] = [
  {
    role: 'DevOps Engineer — Cloud Infrastructure',
    company: 'DrugIT',
    location: 'Tunis, Tunisia · Hybrid',
    dates: 'Dec 2025 — Present',
    bullets: [
      'Architect and operate AWS infrastructure for an AI-native SaaS platform, sustaining 99.9%+ uptime for pharmaceutical clients.',
      'Deploy Kubernetes clusters for Java/Spring Boot microservices, Python AI/LLM pipelines, and document-processing workers.',
      'Automate rolling deployments, monitoring, backup verification, log handling, secrets rotation, and environment provisioning.',
    ],
    technologies: ['AWS', 'Kubernetes', 'Docker', 'Jenkins', 'GitHub Actions', 'Bash', 'Python', 'Spring Boot', 'MySQL', 'Prometheus', 'Grafana'],
  },
  {
    role: 'Product Support Analyst — Incident Response Team',
    company: 'Planisware',
    location: 'Tunis, Tunisia · On-site',
    dates: 'Oct 2025 — Present',
    bullets: [
      'Monitor critical production services, investigate alerts, coordinate incident response, and perform root-cause analysis.',
      'Configure VMware vSphere clusters and virtual machines, including provisioning, snapshots, backup restoration, and disaster recovery.',
      'Administer Linux, SSH, DNS, NTP, and NAS monitoring while automating recurring work with Bash and Rundeck.',
    ],
    technologies: ['VMware vSphere', 'Linux', 'Bash', 'SSH', 'Rundeck', 'Nagios', 'Thruk', 'NAS', 'DNS', 'NTP'],
  },
  {
    role: 'Software Developer Intern',
    company: 'Be Wireless Solutions',
    location: 'Tunis, Tunisia',
    dates: 'Jul 2025 — Sep 2025',
    bullets: ['Developed a customer-support ticket management system with Angular and Quarkus, REST APIs, and a MySQL schema in an Agile/Scrum team.'],
    technologies: ['Angular', 'Quarkus', 'REST APIs', 'MySQL', 'Agile'],
  },
  {
    role: "End-of-Year Study Intern — Embedded AI for Alzheimer's Detection",
    company: 'ISIMM',
    location: 'Monastir, Tunisia',
    dates: 'Jan 2024 — Jun 2024',
    bullets: ['Developed a CNN solution for Alzheimer’s disease detection from medical imaging data and deployed inference to a Raspberry Pi for real-time embedded execution.'],
    technologies: ['Python', 'CNN', 'Computer Vision', 'Raspberry Pi'],
  },
  {
    role: 'IT Infrastructure Intern',
    company: 'VTL Groupe',
    location: 'Menzel Temime, Nabeul',
    dates: 'Jul 2023 — Sep 2023',
    bullets: ['Deployed GLPI and OCS Inventory for IT asset management and tracking while troubleshooting workstation and peripheral issues.'],
    technologies: ['GLPI', 'OCS Inventory', 'IT Support', 'Networking'],
  },
]

const experiencesFr: Experience[] = [
  {
    role: 'Ingénieur DevOps — Infrastructure Cloud',
    company: 'DrugIT',
    location: 'Tunis, Tunisie · Hybride',
    dates: 'Déc. 2025 — Aujourd’hui',
    bullets: [
      'Conçoit et exploite l’infrastructure AWS d’une plateforme SaaS native IA avec plus de 99,9 % de disponibilité.',
      'Déploie des clusters Kubernetes pour des microservices Java/Spring Boot, des pipelines Python IA/LLM et des workers documentaires.',
      'Automatise les déploiements, la supervision, la vérification des sauvegardes, les secrets et le provisionnement des environnements.',
    ],
    technologies: experiencesEn[0].technologies,
  },
  {
    role: 'Analyste Support Produit — Équipe Réponse aux Incidents',
    company: 'Planisware',
    location: 'Tunis, Tunisie · Sur site',
    dates: 'Oct. 2025 — Aujourd’hui',
    bullets: [
      'Supervise les services critiques, analyse les alertes, coordonne la réponse aux incidents et mène des analyses de cause racine.',
      'Configure les clusters et machines virtuelles VMware vSphere, avec snapshots, restauration et reprise après sinistre.',
      'Administre Linux, SSH, DNS, NTP et la supervision NAS, en automatisant les tâches récurrentes avec Bash et Rundeck.',
    ],
    technologies: experiencesEn[1].technologies,
  },
  {
    role: 'Stagiaire Développeur Logiciel', company: 'Be Wireless Solutions', location: 'Tunis, Tunisie', dates: 'Juil. 2025 — Sept. 2025',
    bullets: ['A développé une solution de gestion de tickets avec Angular et Quarkus, des API REST et un schéma MySQL dans une équipe Agile/Scrum.'], technologies: experiencesEn[2].technologies,
  },
  {
    role: 'Stage de Fin d’Année — IA Embarquée pour Alzheimer', company: 'ISIMM', location: 'Monastir, Tunisie', dates: 'Janv. 2024 — Juin 2024',
    bullets: ['A développé une solution CNN de détection d’Alzheimer sur des images médicales et déployé l’inférence sur Raspberry Pi.'], technologies: experiencesEn[3].technologies,
  },
  {
    role: 'Stagiaire Infrastructure IT', company: 'VTL Groupe', location: 'Menzel Temime, Nabeul', dates: 'Juil. 2023 — Sept. 2023',
    bullets: ['A déployé GLPI et OCS Inventory pour le suivi des actifs IT et résolu des incidents matériels et logiciels.'], technologies: experiencesEn[4].technologies,
  },
]

const projectsEn: Project[] = [
  {
    name: 'ProjectFlow + OpsPlatform', type: 'Full-stack ERP and SRE control plane', category: 'featured',
    summary: 'A production-style monorepo separating an enterprise resource planning application from its SRE control plane.',
    bullets: ['Independent application and infrastructure pipelines with path-filtered GitHub Actions.', 'Spring Boot, Angular, PostgreSQL, Docker Compose, K3s, NGINX, and observability.', 'Security-gated delivery with Trivy, GHCR, Terraform, Ansible, and Azure.'],
    technologies: ['Spring Boot', 'Angular', 'PostgreSQL', 'Docker', 'K3s', 'Terraform', 'Ansible', 'GitHub Actions', 'Trivy', 'Azure'],
    metrics: [{ value: '0', label: 'high/critical CVEs' }, { value: 'K3s', label: 'cluster delivery' }, { value: 'IaC', label: 'Terraform + Ansible' }],
  },
  {
    name: 'Smart Freelance and Project Matching Platform', type: 'Cloud-native microservices', category: 'cloud',
    summary: 'A 15+ service platform designed with domain-driven boundaries and database-per-service ownership.',
    bullets: ['Spring Cloud Gateway, Eureka discovery, Config Server, MySQL 8, and Keycloak OAuth2/JWT.', 'Kubernetes, ingress-nginx, persistent volumes, Secrets, ConfigMaps, and Jenkins rolling deployments.'],
    technologies: ['Java', 'Spring Boot', 'Spring Cloud', 'MySQL', 'Docker', 'Kubernetes', 'Jenkins', 'Keycloak', 'OAuth2/JWT'],
    metrics: [{ value: '15+', label: 'microservices' }, { value: 'DDD', label: 'bounded domains' }, { value: 'JWT', label: 'secured APIs' }],
  },
  {
    name: 'CovoitUni', type: 'University carpooling platform', category: 'fullStack',
    summary: 'A closed university platform for ride scheduling, matching, booking, administration, and trust boundaries.',
    bullets: ['PHP/Symfony and MySQL web platform with role-based access.', 'JavaFX desktop client with offline-capable driver dashboards and ride-management workflows.'],
    technologies: ['PHP', 'Symfony', 'JavaFX', 'MySQL', 'HTML', 'CSS'],
    metrics: [{ value: '2', label: 'web + desktop clients' }, { value: 'RBAC', label: 'role boundaries' }, { value: 'Offline', label: 'driver workflows' }],
  },
  {
    name: 'Kebaboucy.ch', type: 'Restaurant management web application', category: 'fullStack',
    summary: 'A responsive, mobile-first customer-facing application optimized for fast loading and practical food-service workflows.',
    bullets: ['TypeScript, Vite, JavaScript, custom PostCSS, and ESLint quality gates.', 'MongoDB for menu, order, and customer data.'],
    technologies: ['TypeScript', 'JavaScript', 'Vite', 'MongoDB', 'PostCSS', 'ESLint'],
    metrics: [{ value: 'Fast', label: 'mobile-first UI' }, { value: 'TS', label: 'typed frontend' }, { value: 'Mongo', label: 'order data' }],
  },
]

const projectsFr: Project[] = projectsEn.map((project, index) => {
  const translated: Project[] = [
    { ...project, type: 'ERP full-stack et plan de contrôle SRE', summary: 'Un monorepo de production séparant une application ERP d’un plan de contrôle SRE.', bullets: ['Pipelines applicatifs et infrastructure indépendants avec GitHub Actions.', 'Spring Boot, Angular, PostgreSQL, Docker Compose, K3s, NGINX et observabilité.', 'Livraison sécurisée avec Trivy, GHCR, Terraform, Ansible et Azure.'] },
    { ...project, type: 'Microservices cloud-native', summary: 'Une plateforme de plus de 15 services conçue avec des frontières métier et une base par service.', bullets: ['Spring Cloud Gateway, Eureka, Config Server, MySQL 8 et Keycloak OAuth2/JWT.', 'Kubernetes, ingress-nginx, volumes persistants, Secrets, ConfigMaps et Jenkins.'] },
    { ...project, type: 'Plateforme universitaire de covoiturage', summary: 'Une plateforme universitaire pour planifier, associer et réserver des trajets.', bullets: ['Plateforme web PHP/Symfony et MySQL avec gestion des rôles.', 'Client JavaFX avec tableaux de bord conducteur utilisables hors ligne.'] },
    { ...project, type: 'Application web de gestion de restaurant', summary: 'Une application responsive et mobile-first pensée pour des parcours de restauration rapides.', bullets: ['TypeScript, Vite, JavaScript, PostCSS personnalisé et ESLint.', 'MongoDB pour les menus, commandes et données clients.'] },
  ]
  return translated[index]
})

const base: LocalizedContent = {
  navigation: { about: 'About', experience: 'Experience', projects: 'Projects', skills: 'Skills', terminal: 'Terminal', cv: 'CV', contact: 'Contact', settings: 'Settings' },
  shell: { activities: 'Activities', available: 'Available for PFE · Jan 2027', language: 'Language', open: 'Open', close: 'Close', minimize: 'Minimize', maximize: 'Maximize', restore: 'Restore', skip: 'Skip boot', systemReady: 'All portfolio services are operational.', desktopHint: 'Double-click an app to begin' },
  about: { eyebrow: 'Cloud · DevOps · SRE Engineer', title: 'I build reliable', titleAccent: 'cloud platforms.', summary: 'Final-year engineering student operating production infrastructure across AWS, Kubernetes, Linux, VMware, CI/CD, monitoring, and incident response.', exploreProjects: 'Explore projects', downloadCv: 'Download CV', facts: [{ value: '99.9%+', label: 'production uptime' }, { value: '15+', label: 'microservices' }, { value: '2 clouds', label: 'AWS + Azure' }], terminalLines: ['Ahmed Iheb Ayed', 'Cloud / DevOps / SRE', '● active (seeking PFE)', 'starts: January 2027'] },
  experience: { title: 'Experience', subtitle: 'Production operations, infrastructure, and software delivery.', current: 'Current', items: experiencesEn },
  projects: { title: 'Projects', subtitle: 'Systems I designed, built, automated, and operated.', filters: { featured: 'Featured', all: 'All projects', cloud: 'Cloud / platform', fullStack: 'Full stack' }, featuredLabel: 'Featured build', items: projectsEn },
  skills: { title: 'Skills / System Monitor', subtitle: 'Tools used to make systems observable, repeatable, and resilient.', categories: [{ name: 'Cloud + Infrastructure', command: 'cloudctl', skills: ['AWS', 'Azure', 'Terraform', 'Ansible', 'VMware vSphere'] }, { name: 'Containers + Delivery', command: 'shipctl', skills: ['Kubernetes', 'K3s', 'Docker', 'Jenkins', 'GitHub Actions', 'Trivy', 'NGINX'] }, { name: 'Systems + Reliability', command: 'srectl', skills: ['Linux', 'Bash', 'Prometheus', 'Grafana', 'Nagios', 'Rundeck', 'SSH', 'DNS', 'NTP'] }, { name: 'Development + Data', command: 'buildctl', skills: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'Python', 'PHP', 'PostgreSQL', 'MySQL', 'MongoDB'] }] },
  terminal: { title: 'Terminal', subtitle: 'A safe, deterministic portfolio shell.', prompt: 'ahmed@portfolio', placeholder: 'Try help, ls, cd projects, or open contact…', help: 'Commands: help · ls · cd · pwd · cat · history · whoami · about · skills · experience · projects · contact · availability · clear · open <app> · lang en|fr', unknown: 'Unknown command. Try help to see the available portfolio commands.', outputs: { whoami: ['Ahmed Iheb Ayed', 'Cloud, DevOps & SRE Engineer'], about: ['Final-year Computer Science Engineering student seeking a six-month PFE internship starting January 2027.'], skills: ['Skills', 'AWS · Kubernetes · Terraform · Ansible · Linux · Java · Spring Boot · Prometheus · Grafana'], experience: ['Experience', 'DrugIT · Planisware · Be Wireless Solutions · ISIMM · VTL Groupe'], projects: ['Projects', 'ProjectFlow + OpsPlatform · Smart Freelance Platform · CovoitUni · Kebaboucy.ch'], contact: ['Contact', 'AhmedIheb.Ayed@Esprit.tn · +216 95 070 433 · linkedin.com/in/ahmed-iheb-ayed-99721022a'], availability: ['Availability', 'Open to a six-month PFE internship from January 2027.'], clear: [] } },
  cv: { title: 'Ahmed Iheb Ayed — CV', subtitle: 'Cloud, DevOps & SRE Engineer', open: 'Open PDF', download: 'Download CV', fallback: 'If the PDF viewer is unavailable, use the download action.' },
  contact: { title: 'Contact', subtitle: 'Let’s build calm, observable operations.', email: 'AhmedIheb.Ayed@Esprit.tn', phone: '+216 95 070 433', location: 'Menzel Temime, Nabeul, Tunisia', linkedin: 'linkedin.com/in/ahmed-iheb-ayed-99721022a/', emailAction: 'Email Ahmed', callAction: 'Call Ahmed', linkedinAction: 'Open LinkedIn' },
  settings: { title: 'Settings', subtitle: 'Tune the desktop experience.', language: 'Language', reducedMotion: 'Reduced motion', replayBoot: 'Replay boot sequence', on: 'On', off: 'Off' },
}

const french: LocalizedContent = {
  ...base,
  navigation: { about: 'À propos', experience: 'Expérience', projects: 'Projets', skills: 'Compétences', terminal: 'Terminal', cv: 'CV', contact: 'Contact', settings: 'Réglages' },
  shell: { activities: 'Activités', available: 'Disponible pour un PFE · Janv. 2027', language: 'Langue', open: 'Ouvrir', close: 'Fermer', minimize: 'Réduire', maximize: 'Agrandir', restore: 'Restaurer', skip: 'Passer le démarrage', systemReady: 'Tous les services du portfolio sont opérationnels.', desktopHint: 'Double-cliquez sur une application' },
  about: { ...base.about, eyebrow: 'Ingénieur Cloud · DevOps · SRE', title: 'Je construis des', titleAccent: 'plateformes cloud fiables.', summary: 'Élève ingénieur en dernière année, j’exploite des infrastructures de production sur AWS, Kubernetes, Linux, VMware, CI/CD, supervision et réponse aux incidents.', exploreProjects: 'Explorer les projets', downloadCv: 'Télécharger le CV', facts: [{ value: '99,9 %+', label: 'disponibilité production' }, { value: '15+', label: 'microservices' }, { value: '2 clouds', label: 'AWS + Azure' }], terminalLines: ['Ahmed Iheb Ayed', 'Cloud / DevOps / SRE', '● actif (recherche PFE)', 'début : janvier 2027'] },
  experience: { title: 'Expérience', subtitle: 'Opérations de production, infrastructure et livraison logicielle.', current: 'Actuel', items: experiencesFr },
  projects: { title: 'Projets', subtitle: 'Systèmes conçus, développés, automatisés et exploités.', filters: { featured: 'À la une', all: 'Tous les projets', cloud: 'Cloud / plateforme', fullStack: 'Full stack' }, featuredLabel: 'Projet à la une', items: projectsFr },
  skills: { ...base.skills, title: 'Compétences / Moniteur système', subtitle: 'Outils utilisés pour rendre les systèmes observables, reproductibles et résilients.' },
  terminal: { ...base.terminal, title: 'Terminal', subtitle: 'Un shell de portfolio sûr et déterministe.', placeholder: 'Essayez help, ls, cd projects ou open contact…', help: 'Commandes : help · ls · cd · pwd · cat · history · whoami · about · skills · experience · projects · contact · availability · clear · open <app> · lang en|fr', unknown: 'Commande inconnue. Essayez help pour voir les commandes disponibles.', outputs: { ...base.terminal.outputs, skills: ['Compétences', 'AWS · Kubernetes · Terraform · Ansible · Linux · Java · Spring Boot · Prometheus · Grafana'], experience: ['Expérience', 'DrugIT · Planisware · Be Wireless Solutions · ISIMM · VTL Groupe'], projects: ['Projets', 'ProjectFlow + OpsPlatform · Smart Freelance Platform · CovoitUni · Kebaboucy.ch'], contact: ['Contact', 'AhmedIheb.Ayed@Esprit.tn · +216 95 070 433 · linkedin.com/in/ahmed-iheb-ayed-99721022a'], availability: ['Disponibilité', 'Ouvert à un stage PFE de six mois à partir de janvier 2027.'] } },
  cv: { title: 'Ahmed Iheb Ayed — CV', subtitle: 'Ingénieur Cloud, DevOps & SRE', open: 'Ouvrir le PDF', download: 'Télécharger le CV', fallback: 'Si le lecteur PDF est indisponible, utilisez le téléchargement.' },
  contact: { title: 'Contact', subtitle: 'Construisons des opérations calmes et observables.', email: base.contact.email, phone: base.contact.phone, location: 'Menzel Temime, Nabeul, Tunisie', linkedin: base.contact.linkedin, emailAction: 'Écrire à Ahmed', callAction: 'Appeler Ahmed', linkedinAction: 'Ouvrir LinkedIn' },
  settings: { title: 'Réglages', subtitle: 'Personnalisez l’expérience du bureau.', language: 'Langue', reducedMotion: 'Mouvements réduits', replayBoot: 'Rejouer le démarrage', on: 'Activé', off: 'Désactivé' },
}

export const content: Record<'en' | 'fr', LocalizedContent> = { en: base, fr: french }

type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] }

function merge<T extends object>(source: T, override: DeepPartial<T>): T {
  const result = { ...source } as T
  for (const key of Object.keys(override) as (keyof T)[]) {
    const value = override[key]
    if (value === undefined) continue
    const original = result[key]
    result[key] = typeof value === 'object' && value !== null && !Array.isArray(value) && typeof original === 'object' && original !== null
      ? merge(original as object, value as DeepPartial<object>) as T[keyof T]
      : value as T[keyof T]
  }
  return result
}

export function getLocalizedContent(locale: 'en' | 'fr' = 'en', override: DeepPartial<LocalizedContent> = {}): LocalizedContent {
  const selected = locale === 'fr' ? french : base
  const localized = merge(base, selected)
  const apply = (fallback: unknown, target: unknown, patch: unknown): unknown => {
    if (!patch || typeof patch !== 'object' || Array.isArray(patch)) return patch === undefined ? fallback : patch
    const result: Record<string, unknown> = { ...(target as Record<string, unknown>) }
    for (const [key, value] of Object.entries(patch as Record<string, unknown>)) {
      result[key] = apply((fallback as Record<string, unknown>)?.[key], result[key], value)
    }
    return result
  }
  return apply(base, localized, override) as LocalizedContent
}

export { appIds }
