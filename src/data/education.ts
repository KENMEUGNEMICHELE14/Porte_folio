import type { EducationItem } from "@/types";

/** ➜ SECTION « FORMATION » (du plus récent au plus ancien) */
export const education: EducationItem[] = [
{
    id: "enseeiht",
    degree: "Double diplôme – Ingénieur en Sciences du Numérique, spécialité Big Data & HPC",
    school: "ENSEEIHT (Toulouse INP)",
    period: "2026 - 2027",
    location: "Toulouse, France",
    status: "En cours",
    description:
      "Arrivée en mobilité dans le cadre du partenariat avec l'ENSPY (Cameroun), j'ai choisi l'ENSEEIHT pour sa spécialisation en Big Data & HPC et l'opportunité d'enrichir mon parcours. Ce cadre d'études me permet d'approfondir mon domaine grâce à des ressources pédagogiques complètes et des enseignants disponibles, tout en appréciant la découverte du multiculturalise qui m'entoure ici.",
    tags: ["Big Data", "HPC", "Double diplôme", "Mobilité"],
  },
  {
  id: "enspy-gi",
  degree: "Génie Informatique",
  school: "École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)",
  period: "2024 - 2026",
  location: "Yaoundé, Cameroun",
  status: "Terminé",
  description:
    "Formation d'ingénieur en informatique (3e et 4e années). Enseignements clés : algorithmique et programmation orientée objet (POO), architecture des systèmes et réseaux, conception et administration de bases de données, ainsi qu'analyse de données.",
  tags: ["Programmation", "Systèmes", "Réseaux", "Data"],
},

  {
    id: "enspy-msp",
    degree: "Mathématiques – Sciences Physiques (MSP)",
    school: "École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)",
    period: "2022 - 2024",
    location: "Yaoundé, Cameroun",
    status: "Terminé",
    description: "Tronc commun (classe préparatoire) en mathématiques et sciences physiques.",
    tags: ["Mathématiques", "Physique","Informatique"],
  },

  {
  id: "uy1-physique",
  degree: "Licence 1 – Physique",
  school: "Université de Yaoundé I",
  period: "2021 - 2022",
  location: "Yaoundé, Cameroun",
  status: "Terminé",
  description:
    "Première année universitaire en filière Physique, généralisant les bases en Electrostatique, thermodynamique, électromagnétisme et outils mathématiques.",
  tags: ["Physique", "Mathématiques"],
},

{
  id: "lycee-ekounou-bac",
  degree: "Baccalauréat Scientifique (Série C)",
  school: "Lycée Bilingue d'Ekounou",
  period: "2020 - 2021",
  location: "Yaoundé, Cameroun",
  status: "Terminé",
  description:
    "Obtention du baccalauréat scientifique série C (spécialité Mathématiques et Sciences Physiques).",
  tags: ["Mathématiques", "Physique", "Chimie"],
},

  // TODO : ajoute ton baccalauréat / licence si tu veux (même format)
];
