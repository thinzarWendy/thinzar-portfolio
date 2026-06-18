import { Publication, ResearchProject } from "@/lib/types";

export const publications: Publication[] = [
  {
    title:
      "Optimizing Latent Space Representation for Tourism Insights: A Metaheuristic Approach",
    authors: "T.A. Win, K. Sunat",
    venue: "Journal of Robotics and Control (JRC)",
    year: 2024,
    type: "journal",
    status: "published",
  },
  {
    title:
      "Enhancing Security in On-Chip Communication: A Survey of Threats and Solutions",
    authors: "T.A. Win",
    venue: "Journal of IoT in Social, Mobile, Analytics, and Cloud",
    year: 2024,
    type: "journal",
    status: "published",
  },
  {
    title:
      "Revolutionizing Anemia Classification with Multilayer Extremely Randomized Tree Learning Machine for Unprecedented Accuracy",
    authors:
      "D.C. Eky Saputra, E. Muryadi, I. Futri, T.A. Win, K. Sunat, T. Ratnanningsih",
    venue: "International Journal of Robotics & Control Systems",
    year: 2024,
    type: "journal",
    status: "published",
  },
  {
    title:
      "Implementation of Machine Learning and Deep Learning Models Based on Structural MRI for Identification of Autism Spectrum Disorder",
    authors: "D.C.E. Saputra, Y. Maulana, T.A. Win, R. Phann, W. Caesaredra",
    venue: "JITEKI",
    year: 2023,
    type: "journal",
    status: "published",
  },
  {
    title:
      "A Review on Edge Computing and 5G in IoT: Architecture & Applications",
    authors: "S. Lanka, T.A. Win, S. Eshan",
    venue: "IEEE ICECA",
    year: 2021,
    type: "conference",
    status: "published",
  },
];

export const researchProjects: ResearchProject[] = [
  {
    title: "Burmese Large Language Model (BurmeseLLM)",
    role: "LLM Project Manager",
    description:
      "Led the development of Myanmar's first Large Language Model ecosystem, including multilingual dataset development, model fine-tuning, deployment, and AI application integration.",
    area: "Large Language Models / NLP",
    status: "completed",
    duration: "2024–2025",
    technologies: [
      "LLMs",
      "LangChain",
      "Mistral 7B",
      "BERT",
      "LayoutLLM",
      "PEFT",
      "DPO",
      "RLHF",
      "AWS",
      "Docker",
    ],
  },
  {
    title:
      "Myanmar News Classification Using Machine Learning and Large Language Models",
    role: "Principal Researcher",
    description:
      "Investigated the effectiveness of machine learning, transformer models, and large language models for Myanmar-language news classification.",
    area: "Natural Language Processing",
    status: "completed",
    technologies: ["Python", "Scikit-learn", "mBERT", "NLP"],
  },
  {
    title:
      "Tourism Review Analytics Using Topic Modeling and Metaheuristic Optimization",
    role: "Principal Researcher",
    description:
      "Applied topic modeling, representation learning, and optimization algorithms to analyze tourism customer reviews.",
    area: "Machine Learning / Data Science",
    status: "completed",
    technologies: [
      "LDA",
      "BERT",
      "PSO",
      "Genetic Algorithms",
      "Clustering",
      "Python",
    ],
  },
  {
    title: "Cancer Health Knowledge Exchange System",
    role: "Researcher",
    description:
      "Developing intelligent systems that support knowledge sharing, health communication, and decision-making within cancer healthcare ecosystems.",
    area: "Healthcare AI",
    focus: "AI-Assisted Health Information Systems",
    status: "ongoing",
    technologies: ["NLP", "Knowledge Management", "Machine Learning"],
  },
  {
    title:
      "Automatic Headline Generation Framework Built with Graph-Based Neural Models",
    role: "Research Lead",
    description:
      "Developing advanced neural architectures for automatic headline generation in low-resource language environments.",
    area: "Natural Language Generation",
    focus: "Graph-Based Neural Models",
    status: "ongoing",
    technologies: ["Graph Neural Networks", "NLP", "Deep Learning", "Transformers"],
  },
  {
    title: "DSS-SCA Research Project",
    role: "Researcher",
    description:
      "Designing intelligent decision support frameworks that integrate machine learning and optimization techniques.",
    area: "Artificial Intelligence",
    focus: "Decision Support Systems",
    status: "ongoing",
    technologies: ["Machine Learning", "Optimization Algorithms"],
  },
  {
    title:
      "Do Feature Selection Techniques Still Matter in the Era of Large Language Models?",
    role: "Principal Researcher",
    description:
      "Evaluating the relevance of traditional feature engineering methods compared to modern transformer and large language model approaches in Myanmar-language classification tasks.",
    area: "Machine Learning / NLP / LLM Evaluation",
    status: "ongoing",
    technologies: ["Python", "LLMs", "NLP", "Feature Engineering"],
  },
];

export const researchAreas = [
  "Large Language Models (LLMs)",
  "Natural Language Processing (NLP)",
  "Myanmar NLP",
  "AI for Low-Resource Languages",
  "Machine Learning and Deep Learning",
  "Optimization Algorithms",
  "Educational Technology",
  "Text Mining and Information Extraction",
  "Data Science and Analytics",
  "Human-Centered AI",
  "Retrieval-Augmented Generation (RAG)",
  "Knowledge Graphs and Graph Neural Networks",
  "Healthcare AI",
  "Document Intelligence",
];

export const researchCollaborations = [
  "Khon Kaen University, Thailand",
  "Stamford International University, Thailand",
  "BurmeseLLM Research Community",
  "International collaborators in AI, Machine Learning, and Health Informatics research",
];

export const conferencePresentations = [
  {
    conference:
      "IEEE International Conference on Electronics, Communication and Aerospace Technology (ICECA)",
    year: 2021,
    topic:
      "A Review on Edge Computing and 5G in IoT: Architecture & Applications",
  },
];
