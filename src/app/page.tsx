"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FiDownload,
  FiArrowRight,
  FiBookOpen,
  FiGithub,
  FiMapPin,
} from "react-icons/fi";
import {
  FaLinkedinIn,
  FaGoogleScholar,
  FaGithub,
  FaOrcid,
  FaResearchgate,
} from "react-icons/fa6";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { personalInfo, stats } from "@/data/personal";
import { publications } from "@/data/research";
import { projects } from "@/data/projects";
import { newsItems } from "@/data/news";

const featuredProjects = projects.filter((p) => p.featured);

const academicLinks = [
  {
    icon: FaGoogleScholar,
    href: personalInfo.socialLinks.googleScholar,
    label: "Google Scholar",
  },
  {
    icon: FaOrcid,
    href: personalInfo.socialLinks.orcid,
    label: "ORCID",
  },
  {
    icon: FaResearchgate,
    href: personalInfo.socialLinks.researchGate,
    label: "ResearchGate",
  },
  {
    icon: FaLinkedinIn,
    href: personalInfo.socialLinks.linkedin,
    label: "LinkedIn",
  },
  {
    icon: FaGithub,
    href: personalInfo.socialLinks.github,
    label: "GitHub",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section — Academic Faculty Profile Style */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/95 dark:from-dark-bg dark:via-dark-bg dark:to-dark-surface">
        {/* Subtle decorative elements */}
        <div className="absolute inset-0 opacity-[0.04]">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="container-custom relative z-10 py-16 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] items-center gap-10 lg:gap-14">
            {/* Left: Profile Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="flex-shrink-0 justify-self-center lg:justify-self-start"
            >
              <div className="relative">
                {/* Decorative ring */}
                <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-accent/40 via-secondary/30 to-accent/40 blur-sm" />
                <div className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-accent via-secondary to-accent opacity-60" />
                <div className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                  <Image
                    src="/profile.jpg"
                    alt="Thinzar Aung Win — Lecturer in Computer Science, Senior AI Engineer, NLP & LLM Researcher"
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 192px, (max-width: 1024px) 224px, 256px"
                  />
                </div>
                {/* Status badge */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-accent text-primary text-xs font-bold rounded-full shadow-lg whitespace-nowrap">
                  Open to Collaboration
                </div>
              </div>
            </motion.div>

            {/* Right: Profile Information */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-center lg:text-left text-white"
            >
              {/* Affiliation label */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-white/80 mb-4 border border-white/10">
                <FiMapPin className="w-3 h-3" />
                Stamford International University, Bangkok
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] mb-3 leading-tight">
                {personalInfo.name}
              </h1>

              <p className="text-base md:text-lg text-accent font-semibold mb-1 font-[family-name:var(--font-heading)]">
                {personalInfo.title}
              </p>

              <p className="text-sm text-white/50 mb-5">
                Faculty of Business and Technology
              </p>

              <p className="text-base text-white/70 italic mb-6 font-[family-name:var(--font-heading)] leading-relaxed max-w-xl mx-auto lg:mx-0">
                &ldquo;{personalInfo.tagline}&rdquo;
              </p>

              {/* Research Interests Tags */}
              <div className="mb-6">
                <p className="text-xs uppercase tracking-widest text-white/40 mb-2 font-semibold">
                  Research Focus
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                  {[
                    "Natural Language Processing",
                    "Large Language Models",
                    "Myanmar NLP",
                    "Machine Learning",
                    "AI in Education",
                  ].map((interest) => (
                    <span
                      key={interest}
                      className="px-3 py-1 text-xs bg-white/8 text-white/75 rounded-full border border-white/10 font-medium"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6">
                <Link
                  href="/research"
                  className="flex items-center gap-2 px-5 py-2.5 bg-accent text-primary font-semibold rounded-lg hover:bg-accent-hover transition-all duration-200 shadow-lg text-sm"
                >
                  <FiBookOpen className="w-4 h-4" />
                  View Research
                </Link>
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-200 border border-white/20 text-sm"
                >
                  <FiDownload className="w-4 h-4" />
                  Download CV
                </a>
                <Link
                  href="/contact"
                  className="flex items-center gap-2 px-5 py-2.5 bg-secondary/80 text-white font-semibold rounded-lg hover:bg-secondary transition-all duration-200 text-sm"
                >
                  Contact Me
                </Link>
              </div>

              {/* Academic Profile Links */}
              <div className="flex items-center justify-center lg:justify-start gap-2">
                {academicLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-9 h-9 flex items-center justify-center rounded-full bg-white/8 hover:bg-accent hover:text-primary text-white/60 transition-all duration-300 border border-white/10 hover:border-accent"
                    aria-label={link.label}
                  >
                    <link.icon className="w-3.5 h-3.5" />
                    <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-[10px] text-white/50 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                      {link.label}
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom accent line */}
        <div className="h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
      </section>

      {/* Animated Counters */}
      <section className="bg-white dark:bg-dark-bg border-b border-border dark:border-dark-border">
        <div className="container-custom py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <AnimatedCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Research */}
      <section className="section-padding bg-surface dark:bg-dark-surface">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-4">
              Featured Research
            </h2>
            <div className="w-16 h-1 bg-accent rounded-full mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {publications.slice(0, 3).map((pub, i) => (
              <motion.div
                key={pub.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white dark:bg-dark-bg rounded-xl border border-border dark:border-dark-border p-6 hover:shadow-lg hover:border-secondary/30 dark:hover:border-accent/30 transition-all duration-300"
              >
                <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-secondary/10 text-secondary dark:bg-secondary/20 mb-3">
                  {pub.type === "journal" ? "Journal" : "Conference"} &middot;{" "}
                  {pub.year}
                </span>
                <h3 className="text-base font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-2 leading-snug line-clamp-3">
                  {pub.title}
                </h3>
                <p className="text-sm text-text-muted dark:text-dark-text-muted mb-1">
                  {pub.authors}
                </p>
                <p className="text-sm font-medium text-secondary dark:text-accent">
                  {pub.venue}
                </p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/research"
              className="inline-flex items-center gap-2 text-secondary dark:text-accent font-semibold hover:gap-3 transition-all duration-200"
            >
              View All Publications
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding bg-white dark:bg-dark-bg">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-4">
              Featured Projects
            </h2>
            <div className="w-16 h-1 bg-accent rounded-full mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-surface dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6 hover:shadow-lg hover:border-secondary/30 dark:hover:border-accent/30 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      project.status === "completed"
                        ? "bg-success/10 text-success"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    {project.status === "completed" ? "Completed" : "Ongoing"}
                  </span>
                  <span className="text-xs text-text-muted dark:text-dark-text-muted">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-text-muted dark:text-dark-text-muted mb-4 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs bg-secondary/10 dark:bg-secondary/20 text-secondary rounded font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-4 text-sm text-secondary dark:text-accent hover:underline"
                  >
                    <FiGithub className="w-4 h-4" />
                    View on GitHub
                  </a>
                )}
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-secondary dark:text-accent font-semibold hover:gap-3 transition-all duration-200"
            >
              View All Projects
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section className="section-padding bg-surface dark:bg-dark-surface">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-4">
              News &amp; Updates
            </h2>
            <div className="w-16 h-1 bg-accent rounded-full mx-auto" />
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {newsItems.slice(0, 5).map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className="flex items-start gap-4 bg-white dark:bg-dark-bg rounded-lg border border-border dark:border-dark-border p-4 hover:border-secondary/30 dark:hover:border-accent/30 transition-all duration-200"
              >
                <div className="flex-shrink-0 w-16 text-center">
                  <span className="text-xs font-medium text-text-muted dark:text-dark-text-muted">
                    {item.date}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <span
                    className={`inline-block px-2 py-0.5 text-xs font-medium rounded mb-1 ${
                      item.type === "publication"
                        ? "bg-secondary/10 text-secondary"
                        : item.type === "role"
                        ? "bg-accent/10 text-accent"
                        : item.type === "certification"
                        ? "bg-success/10 text-success"
                        : "bg-primary/10 text-primary dark:bg-white/10 dark:text-white"
                    }`}
                  >
                    {item.type}
                  </span>
                  <h4 className="text-sm font-semibold text-primary dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-text-muted dark:text-dark-text-muted mt-1">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary dark:from-dark-surface dark:to-dark-bg text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] mb-4">
              Open to Research Collaboration &amp; Partnerships
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              I welcome opportunities for research collaboration, academic
              partnerships, AI consulting, and student research supervision.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-primary font-semibold rounded-lg hover:bg-accent-hover transition-all duration-200 shadow-lg text-lg"
            >
              Get In Touch
              <FiArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
