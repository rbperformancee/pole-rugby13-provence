/**
 * Contenu du site — Pôle Espoirs Rugby à XIII Provence.
 * Source : présentation officielle « Pôle APT 2026 ».
 * Toutes les données éditoriales sont centralisées ici.
 */

export const SITE = {
  name: "Pôle Espoirs Rugby à XIII Provence",
  shortName: "Pôle Rugby XIII Provence",
  tagline: "Réussir sportivement et scolairement",
  season: "Saison 2026 / 2027",
  url: "https://pole-rugby13-provence.vercel.app",
  sponsor: "Benjamin Garcia",
  since: 2006,
  portailUrl:
    "https://www.portail-sportif.fr/RUGBY%20A%20XIII/candidature.html",
  lyceeUrl: "https://www.site.ac-aix-marseille.fr/lyc-apt/spip/",
};

export const CONTACT = {
  name: "Florian Chautard",
  role: "Cadre Technique National · Professeur de sport · Responsable du Pôle",
  phone: "06 07 62 64 87",
  phoneHref: "+33607626487",
  email: "f.chautard@ffr13.fr",
  lycee: "Lycée Charles de Gaulle",
  address: "104 Place Charles de Gaulle, 84405 Apt Cedex",
};

/** Navigation principale — une page par entrée. */
export const NAV = [
  { label: "Le Pôle", href: "/le-pole" },
  { label: "Formation", href: "/formation" },
  { label: "Scolarité", href: "/scolarite" },
  { label: "Historique", href: "/historique" },
  { label: "Candidature", href: "/candidature" },
];

/** Le parcours de performance régional, du club à l'équipe de France. */
export const PARCOURS = [
  {
    title: "Club & Comité d'origine",
    detail: "Écoles de rugby à XIII, Challenge Roger Jourdan La Provence.",
  },
  {
    title: "Pôle Espoirs Rugby à XIII Provence",
    detail: "Structure d'entraînement et de formation des jeunes talents.",
  },
  {
    title: "Ligue Sud PACA",
    detail: "Sélections régionales et compétitions de la Ligue.",
  },
  {
    title: "FFR XIII — Haut niveau",
    detail: "Sélections nationales et parcours vers l'élite.",
  },
];

/** Les trois piliers du « triple projet ». */
export const PILLARS = [
  {
    title: "Formation sportive",
    summary:
      "Un encadrement de spécialistes pour progresser vers le haut niveau.",
    points: [
      "Intervenants spécialistes de la formation du joueur",
      "Lien permanent avec les entraîneurs de club",
      "Questionnaires et entretiens de suivi individualisés",
    ],
  },
  {
    title: "Accompagnement scolaire",
    summary:
      "La réussite scolaire au cœur du projet, en lien étroit avec le lycée.",
    points: [
      "Suivi des notes et bilans hebdomadaires au lycée",
      "Aménagement scolaire et cours de soutien",
      "Présence à tous les conseils de classe",
      "Compte rendu trimestriel aux parents",
    ],
  },
  {
    title: "Suivi médical",
    summary:
      "Un staff médical dédié pour préserver la santé des athlètes.",
    points: [
      "Médecin et kiné référents : soins hebdomadaires",
      "Tests médicaux obligatoires (SMR)",
      "Sensibilisation au bizutage avec Colosse aux pieds d'argile",
    ],
  },
];

/** L'équipe encadrante du Pôle 2026/2027. */
export const STAFF = [
  { name: "Xavier Vasson", role: "Président élu", initials: "XV" },
  {
    name: "Florian Chautard",
    role: "Cadre d'État · Responsable du Pôle",
    initials: "FC",
  },
  {
    name: "Régis Bangoura",
    role: "Entraîneur · Administration · Préparation physique (CDI 35 h)",
    initials: "RB",
  },
  {
    name: "Intervenants terrain",
    role: "2 à 3 intervenants spécifiques rugby à XIII",
    initials: "IT",
  },
  {
    name: "Staff médical",
    role: "1 médecin et 1 kinésithérapeute référents",
    initials: "+",
  },
];

/** Infrastructures regroupées sur le site d'Apt à la rentrée 2026. */
export const FACILITIES = [
  {
    name: "Lycée Charles de Gaulle",
    detail: "Établissement entièrement refait à neuf.",
  },
  { name: "Internat rénové", detail: "Hébergement et demi-pension sur place." },
  {
    name: "Terrain de rugby",
    detail: "Pelouse totalement ré-engazonnée.",
  },
  { name: "Gymnase", detail: "Espace couvert pour la préparation athlétique." },
  {
    name: "Salle de musculation",
    detail: "Renforcement et préparation physique.",
  },
  { name: "Piscine", detail: "Récupération et travail complémentaire." },
];

/** Filières proposées au lycée Charles de Gaulle. */
export const FILIERES = [
  {
    level: "Voie générale",
    items: [
      "9 spécialités (arts plastiques, allemand, français, informatique, SVT…)",
      "7 options facultatives",
      "2 sections européennes",
    ],
  },
  {
    level: "Baccalauréat technologique",
    items: [
      "STMG — Sciences et technologies du management et de la gestion",
      "ST2S — Sciences et techniques de la santé et du social",
    ],
  },
  {
    level: "Baccalauréat professionnel",
    items: [
      "MCV (3 ans) — Métiers du commerce et de la vente, option A",
      "SN (3 ans) — Systèmes numériques, CIEL",
    ],
  },
  {
    level: "CAP & 3ème Prépa-Métiers",
    items: [
      "CAP PSR (2 ans) — Production et service en restauration collective",
      "CAP EPC (2 ans) — Équipier polyvalent du commerce",
      "3ème Prépa-Métiers",
    ],
  },
];

/** Planning hebdomadaire des entraînements. */
export const TRAINING = [
  { day: "Lundi", time: "17 h 00 – 19 h 00", place: "Entraînement" },
  { day: "Mardi", time: "17 h 00 – 19 h 00", place: "Terrain de rugby" },
  { day: "Mercredi", time: "13 h 00 – 17 h 00", place: "Après-midi sportive" },
  { day: "Jeudi", time: "17 h 00 – 19 h 00", place: "Terrain de rugby" },
  {
    day: "Vendredi",
    time: "Soir",
    place: "Entraînement et match avec le club",
  },
];

/** Journée type d'un interne (hors mercredi). */
export const INTERNAT_DAY = [
  { time: "6 h 45", label: "Lever des élèves, toilette" },
  { time: "7 h 15 – 7 h 45", label: "Petit-déjeuner" },
  { time: "8 h 00 – 17 h 10", label: "Cours selon l'emploi du temps" },
  { time: "17 h 15 – 19 h 00", label: "Entraînement" },
  { time: "19 h 00 – 20 h 00", label: "Dîner" },
  { time: "20 h 00 – 21 h 00", label: "Douche, téléphone, rangement" },
  { time: "21 h 15 – 22 h 00", label: "Temps calme, travail scolaire" },
  { time: "22 h 00", label: "Extinction des feux" },
];

/** Tarifs / participation des familles. */
export const TARIFS = [
  {
    title: "Participation Pôle",
    price: "250 € + 1 000 € / an",
    detail:
      "Formation sportive, suivi scolaire et suivi médical. 250 € d'inscription puis 1 000 € de participation annuelle.",
  },
  {
    title: "Internat",
    price: "1 682 € / an",
    detail:
      "Hébergement, demi-pension comprise. Réduction pour les élèves boursiers.",
  },
];

/** Dates clés du recrutement 2026/2027. */
export const KEY_DATES = [
  { date: "Samedi 14 mars 2026", label: "Journée portes ouvertes au lycée (matin)" },
  { date: "Mardi 14 avril 2026", label: "Date limite de dépôt des candidatures" },
  {
    date: "Mercredi 13 mai 2026",
    label: "Journée de recrutement : tests et entretien",
  },
];

/** Étapes de la candidature. */
export const CANDIDATURE_STEPS = [
  {
    title: "Déposer son dossier sur le portail PSQS",
    detail:
      "La candidature dans une structure de haut niveau de la FFR XIII s'enregistre sur le Portail du Sportif de Haut Niveau (PSQS), en remplissant le questionnaire en ligne.",
  },
  {
    title: "Joindre les bulletins scolaires",
    detail:
      "Les bulletins trimestriels ou semestriels doivent être ajoutés au dossier. Documents scannés impérativement — pas de photos. Un bulletin reçu après l'inscription peut être envoyé par mail.",
  },
  {
    title: "Recevoir la confirmation",
    detail:
      "Un mail de confirmation valide la candidature, puis une convocation à la journée de recrutement est envoyée.",
  },
  {
    title: "Participer à la journée de recrutement",
    detail:
      "Présentation de la structure, tests techniques et physiques, puis entretien de motivation.",
  },
];

/**
 * Promotions du Pôle depuis sa création — galerie historique.
 * Classées de la plus récente à la plus ancienne.
 */
export const PROMOS = [
  { season: "2013-2014", img: "/images/promos/promo-2013-2014.jpg", w: 910, h: 1287 },
  { season: "2012-2013", img: "/images/promos/promo-2012-2013.jpg", w: 1114, h: 1400 },
  { season: "2011-2012", img: "/images/promos/promo-2011-2012.jpg", w: 1106, h: 1400 },
  { season: "2010-2011", img: "/images/promos/promo-2010-2011.jpg", w: 1056, h: 1400 },
  { season: "2008-2009", img: "/images/promos/promo-2008-2009.jpg", w: 1121, h: 1400 },
  { season: "2006-2007", img: "/images/promos/promo-2006-2007.jpg", w: 1076, h: 1400 },
  { season: "2005-2006", img: "/images/promos/promo-2005-2006.jpg", w: 1024, h: 1400 },
];

/** Partenaires institutionnels du Pôle (logos dans public/images/partners). */
export const PARTNERS = [
  {
    name: "FFR XIII",
    logo: "/images/partners/ffr-xiii.png",
    w: 128,
    h: 184,
  },
  {
    name: "Ligue Sud PACA",
    logo: "/images/partners/ligue-sud.png",
    w: 408,
    h: 312,
  },
  {
    name: "Agence Nationale du Sport",
    logo: "/images/partners/agence-nationale-sport.png",
    w: 352,
    h: 128,
  },
  {
    name: "Région Sud Provence-Alpes-Côte d'Azur",
    logo: "/images/partners/region-sud.png",
    w: 352,
    h: 192,
  },
  {
    name: "Comité Vaucluse Rugby XIII",
    logo: "/images/partners/comite-vaucluse.png",
    w: 232,
    h: 304,
  },
  {
    name: "La Provence — Challenge Roger Jourdan",
    logo: "/images/partners/challenge-roger-jourdan.png",
    w: 424,
    h: 416,
  },
];
