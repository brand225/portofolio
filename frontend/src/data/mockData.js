// Mock data for the AI Engineer Portfolio

export const personalInfo = {
  name: "Alex Chen",
  title: "Ingénieur Logiciel & Intelligence Artificielle",
  subtitle: "Spécialisé en Machine Learning, Deep Learning et Développement Full-Stack",
  email: "alex.chen@example.com",
  phone: "+33 1 23 45 67 89",
  location: "Paris, France",
  bio: `Ingénieur passionné par l'intelligence artificielle et le développement logiciel moderne. 
        Avec 5+ années d'expérience dans la création de solutions IA innovantes et d'applications web robustes. 
        Expert en machine learning, deep learning, et architectures cloud scalables.`,
  avatar: "/images/avatar-placeholder.jpg",
  resume: "/documents/cv-alex-chen.pdf"
};

export const experiences = [
  {
    id: 1,
    title: "Senior AI Engineer",
    company: "TechCorp AI",
    period: "2022 - Présent",
    location: "Paris, France",
    description: "Développement de modèles de deep learning pour la vision par ordinateur et le NLP. Architecture de pipelines ML en production.",
    technologies: ["Python", "TensorFlow", "PyTorch", "AWS", "Docker", "Kubernetes"]
  },
  {
    id: 2,
    title: "Développeur Full-Stack",
    company: "StartupLab",
    period: "2020 - 2022",
    location: "Lyon, France",
    description: "Création d'applications web modernes avec intégration d'IA. Développement d'APIs RESTful et interfaces utilisateur réactives.",
    technologies: ["React", "Node.js", "Python", "MongoDB", "Docker", "AWS"]
  },
  {
    id: 3,
    title: "Ingénieur Recherche & Développement",
    company: "InnovateTech",
    period: "2019 - 2020",
    location: "Toulouse, France",
    description: "Recherche en machine learning pour l'optimisation industrielle. Développement de POCs et prototypes.",
    technologies: ["Python", "Scikit-learn", "TensorFlow", "OpenCV", "Git"]
  }
];

export const education = [
  {
    id: 1,
    degree: "Master en Intelligence Artificielle",
    school: "École Polytechnique",
    year: "2019",
    location: "Palaiseau, France",
    description: "Spécialisation en machine learning, deep learning et vision par ordinateur."
  },
  {
    id: 2,
    degree: "Diplôme d'Ingénieur Informatique",
    school: "INSA Lyon",
    year: "2017",
    location: "Lyon, France",
    description: "Formation complète en développement logiciel, algorithmes et mathématiques appliquées."
  }
];

export const skills = {
  programming: [
    { name: "Python", level: 95, category: "backend" },
    { name: "JavaScript", level: 90, category: "frontend" },
    { name: "TypeScript", level: 85, category: "frontend" },
    { name: "Java", level: 80, category: "backend" },
    { name: "C++", level: 75, category: "system" },
    { name: "Go", level: 70, category: "backend" }
  ],
  aiml: [
    { name: "TensorFlow", level: 95, category: "ml" },
    { name: "PyTorch", level: 90, category: "ml" },
    { name: "Scikit-learn", level: 90, category: "ml" },
    { name: "OpenAI API", level: 85, category: "ai" },
    { name: "Computer Vision", level: 85, category: "cv" },
    { name: "NLP", level: 80, category: "nlp" },
    { name: "MLOps", level: 75, category: "ops" }
  ],
  web: [
    { name: "React", level: 95, category: "frontend" },
    { name: "Node.js", level: 90, category: "backend" },
    { name: "FastAPI", level: 85, category: "backend" },
    { name: "Django", level: 80, category: "backend" },
    { name: "GraphQL", level: 75, category: "api" },
    { name: "Three.js", level: 70, category: "3d" }
  ],
  devops: [
    { name: "Docker", level: 90, category: "containerization" },
    { name: "AWS", level: 85, category: "cloud" },
    { name: "Kubernetes", level: 80, category: "orchestration" },
    { name: "GitHub Actions", level: 85, category: "ci" },
    { name: "Terraform", level: 75, category: "iac" },
    { name: "Monitoring", level: 70, category: "observability" }
  ]
};

export const projects = [
  {
    id: 1,
    title: "AI Chat Assistant",
    description: "Assistant conversationnel intelligent utilisant GPT-4 et RAG pour répondre aux questions techniques. Interface moderne avec React et animations 3D.",
    image: "/images/project-chat-ai.jpg",
    technologies: ["React", "Python", "OpenAI", "FastAPI", "Pinecone", "Docker"],
    demoUrl: "https://chat-ai-demo.example.com",
    githubUrl: "https://github.com/alexchen/ai-chat-assistant",
    category: "ai",
    featured: true,
    details: "Système de RAG (Retrieval-Augmented Generation) avec base de connaissances vectorielle et interface conversationnelle moderne."
  },
  {
    id: 2,
    title: "Computer Vision Analytics",
    description: "Plateforme d'analyse vidéo en temps réel pour la détection d'objets et le tracking multi-objets. Déployé sur AWS avec architecture microservices.",
    image: "/images/project-cv-analytics.jpg",
    technologies: ["Python", "OpenCV", "YOLO", "TensorFlow", "AWS", "Redis"],
    demoUrl: "https://cv-analytics-demo.example.com",
    githubUrl: "https://github.com/alexchen/cv-analytics",
    category: "ai",
    featured: true,
    details: "Pipeline de traitement vidéo haute performance avec détection en temps réel et alertes intelligentes."
  },
  {
    id: 3,
    title: "3D Portfolio Website",
    description: "Site portfolio moderne avec animations Three.js, modèles 3D interactifs et transitions fluides. Architecture React avec GSAP.",
    image: "/images/project-3d-portfolio.jpg",
    technologies: ["React", "Three.js", "GSAP", "Tailwind", "Vercel"],
    demoUrl: "https://3d-portfolio-demo.example.com",
    githubUrl: "https://github.com/alexchen/3d-portfolio",
    category: "web",
    featured: false,
    details: "Portfolio immersif avec expériences 3D interactives et design futuriste."
  },
  {
    id: 4,
    title: "MLOps Pipeline",
    description: "Pipeline CI/CD complet pour modèles de machine learning avec monitoring, versioning et déploiement automatisé sur Kubernetes.",
    image: "/images/project-mlops.jpg",
    technologies: ["Python", "MLflow", "Kubernetes", "Docker", "Prometheus", "Grafana"],
    demoUrl: null,
    githubUrl: "https://github.com/alexchen/mlops-pipeline",
    category: "devops",
    featured: true,
    details: "Infrastructure MLOps complète avec tracking d'expériences et monitoring de drift."
  }
];

export const blogPosts = [
  {
    id: 1,
    title: "Architecture de Systèmes IA Scalables",
    excerpt: "Guide complet pour concevoir et déployer des applications d'intelligence artificielle à grande échelle avec Docker et Kubernetes.",
    content: `Dans cet article, nous explorons les meilleures pratiques pour créer des systèmes IA robustes et scalables...`,
    publishDate: "2024-01-15",
    readTime: "8 min",
    tags: ["AI", "Architecture", "Kubernetes", "Scalabilité"],
    image: "/images/blog-ai-architecture.jpg",
    featured: true
  },
  {
    id: 2,
    title: "RAG et LLM : Optimiser les Performances",
    excerpt: "Techniques avancées pour améliorer les systèmes de Retrieval-Augmented Generation et réduire les hallucinations des LLM.",
    content: `Le RAG (Retrieval-Augmented Generation) révolutionne la façon dont nous utilisons les LLM...`,
    publishDate: "2024-01-08",
    readTime: "12 min",
    tags: ["LLM", "RAG", "OpenAI", "NLP"],
    image: "/images/blog-rag-optimization.jpg",
    featured: true
  },
  {
    id: 3,
    title: "Three.js et React : Créer des Expériences 3D",
    excerpt: "Tutorial step-by-step pour intégrer des animations 3D modernes dans vos applications React avec react-three-fiber.",
    content: `La création d'expériences 3D interactives dans le web n'a jamais été aussi accessible...`,
    publishDate: "2023-12-20",
    readTime: "15 min",
    tags: ["Three.js", "React", "3D", "WebGL"],
    image: "/images/blog-threejs-react.jpg",
    featured: false
  }
];

export const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/alex-chen-ai",
    icon: "linkedin"
  },
  {
    name: "GitHub",
    url: "https://github.com/alexchen",
    icon: "github"
  },
  {
    name: "Twitter",
    url: "https://twitter.com/alexchen_ai",
    icon: "twitter"
  },
  {
    name: "Email",
    url: "mailto:alex.chen@example.com",
    icon: "email"
  }
];