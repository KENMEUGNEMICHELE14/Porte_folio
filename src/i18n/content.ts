import type { Language } from "./LanguageProvider";

export interface ProjectTranslation {
  title?: string;
  context?: string;
  description: string;
  details?: Record<string, { label: string; text: string }>;
}

const english = {
  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    education: "Education",
    certifications: "Certifications",
    projects: "Projects",
    experience: "Experience",
    competitions: "Competitions",
    engagement: "Community",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    navigation: "Main navigation",
    switchLanguage: "Passer en français",
    switchToLightTheme: "Passer au thème clair",
    switchToDarkTheme: "Passer au thème sombre",
  },
  hero: {
    greeting: "Hello, I'm",
    projects: "View my projects",
    downloadCv: "Download CV (French)",
    avatarAlt: "Profile photo",
  },
  imageSlot: {
    empty: "Image to add",
    previous: "Previous image",
    next: "Next image",
    goTo: "Go to image",
    aboutAlt: "About me photo",
  },
  about: {
    title: "About",
    subtitle: "Who I am, where I come from, and what drives me.",
    heading: "My journey",
    paragraphs: [
      "I am an engineering student pursuing a dual degree at ENSPY (Cameroon) and ENSEEIHT (Toulouse), specializing in Big Data and High Performance Computing (HPC) to develop expertise in processing and analysing data in all its forms.",
      "As a child, my greatest ambition was to become a doctor and devote my life to caring for others. When medical school did not work out, I redirected that passion toward computer engineering with a renewed conviction: you do not need to wear a white coat to save lives.",
      "Today, I want to apply my Data Science and AI skills to precision medicine. I aim to design predictive models that support clinicians in diagnosis, analyse disease progression through complex biomarkers, and contribute to personalised therapies tailored to each patient.",
    ],
    career: "Career goals",
    highlights: [
      {
        tag: "01 • Primary goal",
        title: "Healthcare Data Scientist",
        text: "Build AI and medical imaging models to support diagnosis.",
      },
      {
        tag: "02 • Big Data expertise",
        title: "Healthcare Data Engineer",
        text: "Build secure pipelines to structure medical data.",
      },
      {
        tag: "03 • Academic outlook",
        title: "Academic researcher",
        text: "Share knowledge and advance research in medical AI.",
      },
    ],
  },
  skills: {
    title: "My skills",
    subtitle: "Technologies and tools I use to bring projects to life.",
    spokenLanguages: "Languages",
    groups: {
      "Data & IA": "Data & AI",
      "Développement & Frameworks": "Development & Frameworks",
      "DevOps & Infrastructure": "DevOps & Infrastructure",
      "Électronique & IoT": "Electronics & IoT",
      "Soft Skills": "Soft skills",
      "Environnements & Outils": "Environments & Tools",
    },
    languages: {
      Français: "French",
      Anglais: "English",
      Allemand: "German",
      Natif: "Native",
      Intermédiaire: "Intermediate",
    },
  },
  education: {
    title: "Education",
    subtitle: "My academic journey.",
    inProgress: "In progress",
    completed: "Completed",
    items: {
      enseeiht: {
        degree: "Dual degree – Digital Systems Engineering, Big Data & HPC",
        description:
          "I joined ENSEEIHT through a mobility partnership with ENSPY (Cameroon), choosing its Big Data & HPC specialisation to broaden my academic experience. The programme lets me deepen my expertise with comprehensive learning resources and supportive faculty, while discovering the multicultural environment around me.",
      },
      "enspy-gi": {
        degree: "Computer Engineering",
        description:
          "Computer engineering studies (3rd and 4th years). Key subjects include algorithms and object-oriented programming (OOP), systems and network architecture, database design and administration, and data analysis.",
      },
      "enspy-msp": {
        degree: "Mathematics and Physical Sciences",
        description: "Preparatory programme foundation in mathematics and physical sciences.",
      },
      "uy1-physique": {
        degree: "First-year undergraduate studies – Physics",
        description:
          "First year of university physics, covering electrostatics, thermodynamics, electromagnetism, and mathematical methods.",
      },
      "lycee-ekounou-bac": {
        degree: "Scientific Baccalaureate (Series C)",
        description:
          "Scientific Baccalaureate, Series C, with a focus on mathematics and physical sciences.",
      },
    },
  },
  certifications: {
    title: "Certifications",
    subtitle: "Credentials that demonstrate my skills.",
    verify: "Verify this certification",
    items: {
      cybersecurite: {
        title: "Cybersecurity Certification",
        description:
          "This training taught me essential practices for securing my digital environment and protecting data: spotting phishing attempts, managing passwords securely, separating professional and personal use, and understanding rights and responsibilities related to personal data protection (GDPR).",
      },
      matlab: {
        title: "MATLAB Certification",
        source: "To be confirmed: issuing organisation",
        description: "To be completed: what this certification validates.",
      },
    },
  },
  projects: {
    title: "Projects",
    subtitle: "A selection of projects that showcase what I build.",
    filter: "Filter projects",
    all: "All",
    viewOnline: "View live",
    statusInProgress: "In progress",
    statusCompleted: "Completed",
    categories: {
      "IoT & Électronique": "IoT & Electronics",
      "Data & IA": "Data & AI",
      "Full-Stack": "Full-stack",
      "Front-end": "Front-end",
    },
    tags: {
      Mathématiques: "Mathematics",
      Physique: "Physics",
      Informatique: "Computer Science",
      Programmation: "Programming",
      Systèmes: "Systems",
      Réseaux: "Networks",
      Mobilité: "Mobility",
      Électronique: "Electronics",
      Matériel: "Hardware",
      Maintenance: "Maintenance",
      "Nettoyage des données": "Data cleaning",
      "Entrainement des modèles": "Model training",
      Santé: "Healthcare",
      "Application mobile": "Mobile app",
    },
    items: {
      roadtrack: {
        context: "Group project (6 people)",
        description:
          "An electronic vehicle-tracking device that detects when a vehicle leaves an owner-defined area and sends an immediate alert.",
        details: {
          Logiciel: {
            label: "Software",
            text: "A mobile app displays the vehicle's location. Its Stop button sends a command to the device through the gateway.",
          },
          Matériel: {
            label: "Hardware",
            text: "An embedded unit containing the required components, which sends data to the gateway using LoRa technology.",
          },
          "Retour d'expérience": {
            label: "What I learned",
            text: "A memorable project: hardware brought several technical challenges, including component availability, but the team ultimately delivered a working result.",
          },
        },
      },
      "diagnostic-tumeur": {
        title: "Tumour diagnosis",
        context: "Personal project",
        description:
          "A diagnostic project that predicts whether a breast tumour is malignant or benign, helping support timely decisions. It grew out of my interest in applying data science to medicine.",
        details: {
          Modélisation: {
            label: "Modelling",
            text: "Prepared 569 clinical samples and compared four models (baseline, logistic regression, decision tree, and random forest) using five metrics: accuracy, precision, recall, F1 score, and ROC-AUC.",
          },
          "Résultat & Choix": {
            label: "Results & model selection",
            text: "Selected logistic regression (97.4% recall, 0.993 ROC-AUC) and tuned the decision threshold to maximise malignant tumour detection and reduce false negatives.",
          },
        },
      },
      fultang: {
        description:
          "A hospital patient-tracking platform that brings each patient's journey into a single digital record, taking medical history and care pathway into account.",
        details: {
          "Digitalisation des données": {
            label: "Data digitisation",
            text: "Patient information is recorded across the hospital departments they visit, and their record is automatically forwarded from one department to another as needed.",
          },
          "Export de données": {
            label: "Data export",
            text: "Anonymised data can be exported as a JSON file for external APIs, such as the MedTutor application for virtual-patient simulations.",
          },
        },
      },
      getcad: {
        title: "GETCAD BTP website",
        description:
          "A responsive showcase website for GETCAD BTP, a construction and civil engineering company in Yaoundé. It features the company's services, a gallery of 13 projects, a contact form, and a WhatsApp link.",
      },
    },
  },
  experience: {
    title: "Experience",
    subtitle: "Internships and roles that have shaped my skills.",
    items: {
      "credit-foncier": {
        role: "Software Analysis and Development Intern",
        location: "On-site, Cameroon",
        period: "July 2026 - September 2026",
        bullets: [
          "Implemented an automatic physical-mail notification system between departments.",
          "Captured changes in the company's database with Debezium and routed them through Kafka.",
          "Created a dashboard to visualise incoming and outgoing mail.",
          "Tracked mail processing by user department and selected time period.",
        ],
      },
      "afrogeek-2024": {
        role: "IT Maintenance Intern",
        location: "Yaoundé, Cameroon",
        period: "July 2024 - September 2024",
        bullets: [
          "Diagnosed motherboard issues.",
          "Replaced faulty components.",
          "Built small power supplies.",
        ],
      },
      "afrogeek-2023": {
        role: "IT Maintenance Intern",
        location: "Central Market, Yaoundé, Cameroon",
        period: "July 2023 - September 2023",
        bullets: [
          "Disassembled computers.",
          "Replaced display screens.",
          "Studied how a computer's charging system works.",
        ],
      },
    },
  },
  competitions: {
    title: "Competitions",
    subtitle: "Hackathons and technical competitions I have taken part in.",
    details: "View details",
    participant: "Participant",
    items: {
      "hackverse-2025": {
        description: "Designed a … (project description to be completed).",
        team: "Team",
        period: "March 2026",
      },
    },
  },
  engagement: {
    title: "Community involvement",
    subtitle: "Causes and organisations I support.",
    groups: {
      "Engagement civique": "Civic engagement",
      "Vie associative": "Community and student activities",
    },
    items: {
      "cours-complementaires": {
        title: "Supplementary tutoring",
        period: "Since November 2026",
        description: "I support students in mathematics, physics, and chemistry.",
      },
      "aide-mobilite": {
        title: "Support for students with reduced mobility",
        period: "Available",
        description: "Supporting students with reduced mobility throughout their studies.",
      },
      "enseeiht-benevolat": {
        title: "Volunteering – ENSEEIHT",
        role: "Volunteer",
        description:
          "Helped with a food drive and the organisation of ENSEEIHT's International Day.",
      },
      "club-gi-cellule-projet": {
        title: "Project Unit – Computer Engineering Club (ENSPY)",
        role: "Member",
        description:
          "Worked in a team of three to analyse requirements and write functional specifications for a company mutual-benefit management application covering contributions, savings, and employee loans.",
      },
      "club-gi-sg": {
        title: "Executive Committee – Computer Engineering Club (ENSPY)",
        role: "Deputy Secretary-General",
        description:
          "Throughout the term, I wrote meeting minutes and invitation letters for guests attending the events we organised.",
      },
      delegue: {
        title: "Class representative",
        role: "Class delegate",
        description: "Represented the class to the school administration.",
      },
    },
  },
  contact: {
    title: "Get in touch",
    subtitle: "Have a project, opportunity, or question? Send me a message.",
    information: "Contact information",
    sendMessage: "Send me a message",
    name: "Name",
    email: "Email",
    subject: "Subject",
    message: "Message",
    send: "Send message",
    missingEmail: "Add your email address in src/data/profile.ts to enable sending.",
  },
  footer: "All rights reserved.",
} as const;

const englishProfile = {
  title: "Engineering Student in Big Data & HPC",
  heroIntro:
    "I am an engineering student at ENSEEIHT in Toulouse, specialising in Big Data and High Performance Computing, with a strong interest in applying data science to healthcare.",
};

const french = {
  nav: {
    home: "Accueil",
    about: "À propos",
    skills: "Compétences",
    education: "Formation",
    certifications: "Certifications",
    projects: "Projets",
    experience: "Expérience",
    competitions: "Compétitions",
    engagement: "Engagement",
    contact: "Contact",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    navigation: "Navigation principale",
    switchLanguage: "Switch to English",
    switchToLightTheme: "Switch to light theme",
    switchToDarkTheme: "Switch to dark theme",
  },
  hero: {
    greeting: "Salut, je suis",
    projects: "Voir mes projets",
    downloadCv: "Télécharger mon CV (français)",
    avatarAlt: "Photo de profil",
  },
  imageSlot: {
    empty: "Image à ajouter",
    previous: "Image précédente",
    next: "Image suivante",
    goTo: "Aller à l'image",
    aboutAlt: "Photo à propos",
  },
  about: {
    title: "À propos",
    subtitle: "Qui je suis, d'où je viens et ce qui me motive.",
    heading: "Mon parcours",
    career: "Mes perspectives de carrière",
  },
  skills: {
    title: "Mes compétences",
    subtitle: "Technologies et outils que j'utilise pour mener mes projets.",
    spokenLanguages: "Langues parlées",
  },
  education: {
    title: "Formation",
    subtitle: "Mon parcours académique.",
    inProgress: "En cours",
    completed: "Terminé",
  },
  certifications: {
    title: "Mes certifications",
    subtitle: "Les acquis qui attestent de mes compétences.",
    verify: "Vérifier cette certification",
  },
  projects: {
    title: "Mes projets",
    subtitle: "Une sélection de projets qui illustrent ce que je construis.",
    filter: "Filtrer les projets",
    all: "Tous",
    viewOnline: "Voir en ligne",
    statusInProgress: "En cours",
    statusCompleted: "Terminé",
  },
  experience: {
    title: "Mon expérience",
    subtitle: "Les stages et missions qui ont façonné mes compétences.",
  },
  competitions: {
    title: "Mes compétitions",
    subtitle: "Hackathons et compétitions techniques auxquels j'ai participé.",
    details: "Voir les détails",
  },
  engagement: {
    title: "Mon engagement",
    subtitle: "Les causes et associations que je soutiens.",
  },
  contact: {
    title: "Contactez-moi",
    subtitle: "Un projet, une opportunité ou une question ? Écris-moi.",
    information: "Informations de contact",
    sendMessage: "Envoie-moi un message",
    name: "Nom",
    email: "E-mail",
    subject: "Sujet",
    message: "Message",
    send: "Envoyer le message",
    missingEmail: "Renseigne ton e-mail dans src/data/profile.ts pour activer l'envoi.",
  },
  footer: "Tous droits réservés.",
} as const;

export const messages = { fr: french, en: english };
export const englishProfileText = englishProfile;
export const englishContent = english;

export function getEnglishProject(id: string): ProjectTranslation | undefined {
  return (english.projects.items as Record<string, ProjectTranslation>)[id];
}

export function translateTag(language: Language, tag: string) {
  return language === "en"
    ? english.projects.tags[tag as keyof typeof english.projects.tags] ?? tag
    : tag;
}
