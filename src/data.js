
export const profile = {
  name: "Aghiles Fellag",
  shortName: "Aghiles",
  initials: "AF",
<<<<<<< Updated upstream

  title: "Stage Intelligence Artificielle & Data",

  headline:
    "Étudiant en L3 Informatique à l’Université de Lille à partir d’avril 2027.",

  location: "Lille, France · Mobile Hauts-de-France / Paris",

  availability:
    "Stage conventionné de 3 à 5 mois · À partir d’avril 2027",

  email: "fellag.aghiles@gmail.com",
=======
  title: "Alternance IA / Data / Big Data / MLOps",
  headline: "Étudiant en informatique, admis en Mastère IA & Big Data à l’ESGI dès septembre 2026.",
  location: "France",
  availability: "Alternance 12 à 24 mois · septembre 2026 · rythme 3 semaines entreprise / 1 semaine école",
  email: "aghiles.proj@gmail.com",
>>>>>>> Stashed changes
  phone: "+33 6 16 68 19 38",

  github: "https://github.com/fellag-aghiles",
  githubLabel: "github.com/fellag-aghiles",

  linkedin: "https://www.linkedin.com/in/aghiles-fellag",
  linkedinLabel: "linkedin.com/in/aghiles-fellag",

  website: "https://fellag-aghiles.github.io",
  websiteLabel: "fellag-aghiles.github.io",

  roles: [
    "Machine Learning",
    "Deep Learning",
    "Data Science",
    "Data Engineering",
    "AI Engineering"
  ],

  summary:
    "Étudiant en informatique intéressé par l'intelligence artificielle et la science des données. Je développe des projets autour du Machine Learning, du Deep Learning, de l'analyse de données et des technologies d'IA générative. Je souhaite mettre mes compétences en pratique au sein d'une équipe Data ou IA, participer à des projets concrets et approfondir mes connaissances dans un environnement technique stimulant.",

  about: [
    "Étudiant en L3 Informatique à l’Université de Lille à partir d’avril 2027, je recherche un stage conventionné de 3 à 5 mois dans les domaines de l’intelligence artificielle, du Machine Learning, du Deep Learning ou de la Data Science.",

    "Mon parcours m’a permis d’acquérir des bases en apprentissage automatique, en traitement de données et en développement informatique. J’ai travaillé avec Python, SQL, Pandas, NumPy, Scikit-learn, PyTorch et TensorFlow. J’ai notamment exploré différents algorithmes et architectures : régression, classification, Random Forest, CNN, LSTM, GRU et clustering.",

    "Je m'intéresse autant à l'exploitation et à l'analyse des données qu'au développement de modèles d'intelligence artificielle. Je souhaite intégrer une équipe technique pour contribuer à des projets concrets, participer à des expérimentations, développer mes compétences et découvrir les pratiques professionnelles du domaine."
  ],
};

export const highlights = [
  "Python · SQL · Pandas · NumPy",
  "Machine Learning · Deep Learning",
  "PyTorch · TensorFlow · Scikit-learn",
  "Data Science · LLM · AI Agents",
];

export const skillsGroups = [
  {
    title: "Machine Learning",
    items: [
      "Scikit-learn",
      "Supervised Learning",
      "Classification",
      "Regression",
      "Random Forest",
      "K-means",
      "Model Evaluation"
    ],
  },
  {
    title: "Deep Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "CNN",
      "LSTM",
      "GRU",
      "Neural Networks"
    ],
  },
  {
    title: "Data Science & Analytics",
    items: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Preprocessing",
      "Data Visualization",
      "Power BI"
    ],
  },
  {
    title: "IA générative & LLM",
    items: [
      "LLM",
      "Ollama",
      "RAG",
      "Prompt Engineering",
      "AI Agents",
      "Function Calling"
    ],
  },
  {
    title: "Big Data & MLOps",
    items: [
      "Apache Spark",
      "Hadoop",
      "Kafka",
      "Docker",
      "Git",
      "GitHub"
    ],
  },
  {
    title: "Développement logiciel",
    items: [
      "Flask",
      "REST APIs",
      "PHP",
      "Node.js",
      "MySQL",
      "SQL Server",
      "React.js",
      "JavaScript",
      "Linux"
    ],
  },
];

export const projects = [
  {
    id: 0,
    title: "Assistant IA local avec DeepSeek/Ollama",
    category: "IA générative",
    description:
      "Développement d'un assistant IA local avec un backend Flask et un modèle de langage exécuté via Ollama. Exploration des interactions avec les LLM, de la structuration des prompts et de l'intégration de fonctionnalités conversationnelles.",
    tech: "Python · Flask · Ollama · DeepSeek · Prompt Engineering",
    github: "https://github.com/fellag-aghiles",
    live: "",
    status: "AI Project",
  },
  {
    id: 1,
    title: "Prototypes ML : vision, classification et séries temporelles",
    category: "Machine Learning & Deep Learning",
    description:
      "Expérimentations autour de différents algorithmes de Machine Learning et architectures neuronales. Préparation des données, entraînement des modèles, évaluation des performances et visualisation des résultats.",
    tech: "Python · PyTorch · TensorFlow · Scikit-learn · CNN · LSTM",
    github: "https://github.com/fellag-aghiles",
    live: "",
    status: "ML Projects",
  },
  {
    id: 2,
    title: "Bot de veille logement avec alertes Telegram",
    category: "Automatisation & Python",
    description:
      "Développement d'un outil automatisé de surveillance d'annonces publiques. Collecte d'informations avec Selenium, détection de nouvelles disponibilités et envoi de notifications via Telegram.",
    tech: "Python · Selenium · Telegram Bot · Oracle Server",
    github: "https://github.com/fellag-aghiles",
    live: "",
    status: "Automation",
  },
  {
    id: 3,
    title: "Dashboard Power BI orienté KPI",
    category: "Data Science & Analytics",
    description:
      "Conception d'un tableau de bord interactif pour structurer et analyser des données, suivre des indicateurs de performance et faciliter l'interprétation des résultats.",
    tech: "Power BI · SQL · Power Query · DAX · KPI",
    github: "https://github.com/fellag-aghiles",
    live: "",
    status: "Data Project",
  },
  {
    id: 4,
    title: "Fixy Solution — plateforme de services à domicile",
    category: "Projet web / app",
    description:
      "Conception d'un projet de plateforme numérique mettant en relation utilisateurs et professionnels. Travail sur la logique fonctionnelle, l'expérience utilisateur et l'organisation des fonctionnalités.",
    tech: "UI/UX · Web · App mobile · Service Design · Documentation",
    github: "https://github.com/fellag-aghiles",
    live: "",
    status: "Product Design",
  },
  {
    id: 5,
    title: "Backends et applications web",
    category: "Software Engineering",
    description:
      "Développement d'applications et de backends avec intégration d'APIs, gestion des données et conception de fonctionnalités côté serveur.",
    tech: "Flask · PHP · MySQL · React.js · REST APIs",
    github: "https://github.com/fellag-aghiles",
    live: "",
    status: "Development",
  },
];

export const smallProjects = [
  {
    id: 10,
    title: "Portfolio GitHub Pages",
    category: "Portfolio",
    description:
      "Portfolio personnel présentant mon parcours, mes compétences techniques et mes projets en intelligence artificielle et science des données.",
    tech: "React · Sass · GitHub Pages",
    github: "https://github.com/fellag-aghiles",
    live: "https://fellag-aghiles.github.io",
    status: "Online",
  },
  {
    id: 11,
    title: "Jeux et prototypes Unity",
    category: "Créativité technique",
    description:
      "Prototypes développés avec C# et Unity, renforçant mes compétences en programmation, logique algorithmique et développement logiciel.",
    tech: "Unity · C# · Game Logic",
    github: "https://github.com/fellag-aghiles",
    live: "",
    status: "Prototype",
  },
];
