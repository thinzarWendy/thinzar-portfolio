export interface Education {
  degree: string;
  university: string;
  location: string;
  years: string;
  graduationYear: string;
  thesis?: string;
  gpa: string;
  achievements: string[];
  specializations: string[];
}

export interface Experience {
  title: string;
  organization: string;
  department?: string;
  location: string;
  duration: string;
  type: "academic" | "industry" | "internship" | "training";
  responsibilities: string[];
  accomplishments: string[];
  technologies?: string[];
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: "journal" | "conference";
  status: "published" | "accepted" | "under-review";
  doi?: string;
  link?: string;
}

export interface ResearchProject {
  title: string;
  role: string;
  description: string;
  area: string;
  focus?: string;
  status: "completed" | "ongoing";
  duration?: string;
  technologies?: string[];
}

export interface Project {
  title: string;
  category: string;
  tags: string[];
  role: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  status: "completed" | "ongoing" | "active";
  featured?: boolean;
  screenshotAvailable?: boolean;
}

export interface Skill {
  name: string;
  proficiency: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  percentage: number;
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: Skill[];
}

export interface Course {
  name: string;
  category: string;
}

export interface Certification {
  name: string;
  organization: string;
  date: string;
  credentialLink?: string;
  description: string;
}

export interface Award {
  title: string;
  organization: string;
  year: string;
  description: string;
  type: "academic" | "professional" | "research";
}

export interface NewsItem {
  title: string;
  date: string;
  description: string;
  type: "publication" | "award" | "role" | "research" | "certification";
  link?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}
