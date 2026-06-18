import { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    title: "Burmese Large Language Model (BurmeseLLM)",
    category: "LLM",
    tags: ["LLM", "NLP"],
    role: "Project Manager & AI Engineer",
    description:
      "Led the development of Myanmar's first Large Language Model ecosystem. Managed multilingual datasets, model training, fine-tuning, deployment, and enterprise AI applications.",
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
    status: "completed",
    featured: true,
  },
  {
    title: "Resume Screening AI",
    category: "AI",
    tags: ["AI", "NLP", "HR Tech"],
    role: "Solo Developer",
    description:
      "Developed an AI-powered resume screening system that automatically analyzes and evaluates candidate resumes against job requirements. Leverages NLP and LLMs to rank applicants and identify relevant skills.",
    technologies: [
      "Python",
      "Streamlit",
      "LLMs",
      "NLP",
      "Resume Parsing",
      "AI-Based Candidate Ranking",
    ],
    github: "https://github.com/thinzarWendy/resume-screening-ai",
    status: "completed",
    featured: true,
    screenshotAvailable: true,
  },
  {
    title:
      "Evaluation of LLMs for Myanmar Text Summarization and Translation",
    category: "NLP",
    tags: ["NLP", "LLM", "Research"],
    role: "Principal Researcher",
    description:
      "Comprehensive evaluation of multiple Large Language Models for Myanmar-language text summarization and machine translation tasks using automated metrics and human assessment.",
    technologies: [
      "LLMs",
      "NLP",
      "Python",
      "MetricX",
      "ROUGE",
      "Machine Translation",
    ],
    status: "ongoing",
    featured: true,
    screenshotAvailable: true,
  },
  {
    title: "Myanmar News Classification Framework",
    category: "NLP",
    tags: ["NLP", "ML"],
    role: "Researcher",
    description:
      "Developed machine learning and transformer-based classification systems for Myanmar news categorization. Evaluated traditional feature engineering approaches against modern LLM-based methods.",
    technologies: ["Python", "Scikit-learn", "mBERT", "NLP", "Feature Engineering"],
    status: "completed",
  },
  {
    title: "Tourism Review Analytics Using Metaheuristic Optimization",
    category: "ML",
    tags: ["ML", "Data Science"],
    role: "Principal Researcher",
    description:
      "Master's thesis project combining topic modeling, latent space optimization, clustering, and customer review analytics to generate tourism insights.",
    technologies: [
      "LDA",
      "BERT",
      "PSO",
      "Genetic Algorithms",
      "Clustering",
      "Python",
    ],
    status: "completed",
  },
  {
    title: "Cancer Health Knowledge Exchange System",
    category: "Healthcare AI",
    tags: ["Healthcare AI", "NLP"],
    role: "Researcher",
    description:
      "Research project focusing on intelligent health information exchange, knowledge sharing, and AI-assisted decision support for healthcare communities.",
    technologies: ["NLP", "Knowledge Management", "Machine Learning", "Data Analytics"],
    status: "ongoing",
  },
  {
    title: "Automatic Headline Generation Framework",
    category: "NLP",
    tags: ["NLP", "Deep Learning"],
    role: "Research Lead",
    description:
      "Developing a graph-based neural framework for automatic headline generation, particularly for low-resource language applications.",
    technologies: [
      "Graph Neural Networks",
      "NLP",
      "Deep Learning",
      "Transformers",
    ],
    status: "ongoing",
  },
  {
    title: "DSS-SCA Intelligent Decision Support System",
    category: "AI",
    tags: ["AI", "ML"],
    role: "Researcher",
    description:
      "Design and development of an AI-driven decision support framework integrating optimization algorithms and machine learning techniques.",
    technologies: ["Machine Learning", "Optimization Algorithms", "Decision Support Systems"],
    status: "ongoing",
  },
  {
    title: "GPT-Based Burmese Text Generation Model",
    category: "LLM",
    tags: ["LLM", "NLP", "Generative AI"],
    role: "Researcher",
    description:
      "Fine-tuned EleutherAI GPT-Neo 125M model for Myanmar language generation tasks and deployed through Hugging Face infrastructure.",
    technologies: ["GPT-Neo", "Hugging Face", "PyTorch", "NLP"],
    status: "completed",
  },
  {
    title: "Myanmar Newspaper OCR and Information Extraction Pipeline",
    category: "NLP",
    tags: ["NLP", "Document AI"],
    role: "Researcher & System Architect",
    description:
      "Designed an end-to-end pipeline for newspaper digitization including OCR, layout analysis, article extraction, headline detection, and translation-ready data generation.",
    technologies: [
      "OCR",
      "Document AI",
      "NLP",
      "Layout Detection",
      "Information Extraction",
    ],
    status: "ongoing",
  },
  {
    title: "AI-Powered Educational Assistant",
    category: "EdTech",
    tags: ["EdTech", "AI", "LLM"],
    role: "Lecturer & AI Engineer",
    description:
      "Developed AI-assisted educational workflows and learning support systems to enhance student engagement, project guidance, and classroom learning experiences.",
    technologies: [
      "LLMs",
      "Prompt Engineering",
      "Educational Technology",
      "Web Applications",
    ],
    status: "active",
  },
  {
    title: "Sales Analytics and PESTEL Classification Platform",
    category: "ML",
    tags: ["ML", "Data Science", "Business Analytics"],
    role: "Data Scientist",
    description:
      "Developed business analytics and NLP classification solutions during internship projects, integrating machine learning models with Flask APIs and Docker deployments.",
    technologies: ["Flask", "Docker", "Machine Learning", "NLP", "Python"],
    status: "completed",
  },
];

export const projectCategories = [
  "All",
  "NLP",
  "LLM",
  "AI",
  "ML",
  "Data Science",
  "Healthcare AI",
  "EdTech",
  "Document AI",
];
