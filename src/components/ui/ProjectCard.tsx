"use client";

import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const statusColor = {
    completed: "bg-success/10 text-success",
    ongoing: "bg-warning/10 text-warning",
    active: "bg-secondary/10 text-secondary",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6 hover:shadow-lg hover:border-secondary/30 dark:hover:border-accent/30 transition-all duration-300 flex flex-col"
    >
      <div className="flex items-start justify-between mb-3">
        <span
          className={`px-3 py-1 text-xs font-medium rounded-full ${statusColor[project.status]}`}
        >
          {project.status === "completed"
            ? "Completed"
            : project.status === "ongoing"
            ? "Ongoing"
            : "Active"}
        </span>
        <span className="text-xs font-medium text-text-muted dark:text-dark-text-muted bg-surface dark:bg-dark-bg px-2 py-1 rounded">
          {project.category}
        </span>
      </div>

      <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-2 group-hover:text-secondary dark:group-hover:text-accent transition-colors">
        {project.title}
      </h3>

      <p className="text-sm text-text-muted dark:text-dark-text-muted mb-3 leading-relaxed">
        {project.role}
      </p>

      <p className="text-sm text-text dark:text-dark-text mb-4 leading-relaxed flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.technologies.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 text-xs bg-secondary/10 dark:bg-secondary/20 text-secondary dark:text-secondary rounded font-medium"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 5 && (
          <span className="px-2 py-0.5 text-xs bg-surface dark:bg-dark-bg text-text-muted dark:text-dark-text-muted rounded">
            +{project.technologies.length - 5} more
          </span>
        )}
      </div>

      <div className="flex items-center gap-3 pt-3 border-t border-border dark:border-dark-border">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-text-muted dark:text-dark-text-muted hover:text-secondary dark:hover:text-accent transition-colors"
          >
            <FiGithub className="w-4 h-4" />
            GitHub
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-text-muted dark:text-dark-text-muted hover:text-secondary dark:hover:text-accent transition-colors"
          >
            <FiExternalLink className="w-4 h-4" />
            Demo
          </a>
        )}
      </div>
    </motion.div>
  );
}
