"use client";

import { motion } from "framer-motion";
import { FiFileText, FiExternalLink } from "react-icons/fi";
import { Publication } from "@/lib/types";

interface PublicationCardProps {
  publication: Publication;
  index: number;
}

export default function PublicationCard({
  publication,
  index,
}: PublicationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6 hover:border-secondary/30 dark:hover:border-accent/30 transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-secondary/10 dark:bg-secondary/20">
          <FiFileText className="w-5 h-5 text-secondary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-2 leading-snug">
            {publication.title}
          </h3>
          <p className="text-sm text-text-muted dark:text-dark-text-muted mb-1">
            {publication.authors}
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="text-sm font-medium text-secondary dark:text-accent">
              {publication.venue}
            </span>
            <span className="text-text-muted dark:text-dark-text-muted">
              &middot;
            </span>
            <span className="text-sm text-text-muted dark:text-dark-text-muted">
              {publication.year}
            </span>
            <span
              className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                publication.type === "journal"
                  ? "bg-secondary/10 text-secondary"
                  : "bg-accent/10 text-accent"
              }`}
            >
              {publication.type === "journal" ? "Journal" : "Conference"}
            </span>
            <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-success/10 text-success">
              {publication.status === "published"
                ? "Published"
                : publication.status === "accepted"
                ? "Accepted"
                : "Under Review"}
            </span>
          </div>
          {publication.link && (
            <a
              href={publication.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-3 text-sm text-secondary dark:text-accent hover:underline"
            >
              <FiExternalLink className="w-3.5 h-3.5" />
              View Paper
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
