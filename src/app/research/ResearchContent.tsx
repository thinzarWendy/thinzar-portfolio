"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiUsers } from "react-icons/fi";
import PageHeader from "@/components/ui/PageHeader";
import PublicationCard from "@/components/ui/PublicationCard";
import FilterButton from "@/components/ui/FilterButton";
import {
  publications,
  researchProjects,
  researchAreas,
  researchCollaborations,
  conferencePresentations,
} from "@/data/research";

function FadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function ResearchContent() {
  const [pubFilter, setPubFilter] = useState<string>("All");

  const years = [...new Set(publications.map((p) => String(p.year)))].sort(
    (a, b) => Number(b) - Number(a)
  );
  const filterOptions = ["All", ...years, "Journal", "Conference"];

  const filtered = publications.filter((pub) => {
    if (pubFilter === "All") return true;
    if (pubFilter === "Journal") return pub.type === "journal";
    if (pubFilter === "Conference") return pub.type === "conference";
    return String(pub.year) === pubFilter;
  });

  return (
    <>
      <PageHeader
        title="Research Portfolio"
        subtitle="Advancing AI technologies for low-resource languages and impactful applications"
        breadcrumb="Research"
      />

      <div className="section-padding">
        <div className="container-custom">
          {/* Research Areas */}
          <FadeIn>
            <div className="max-w-4xl mx-auto mb-16">
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6">
                Research Areas
              </h3>
              <div className="flex flex-wrap gap-2">
                {researchAreas.map((area) => (
                  <span
                    key={area}
                    className="px-4 py-2 bg-secondary/10 dark:bg-secondary/20 text-secondary rounded-lg text-sm font-medium border border-secondary/20 dark:border-secondary/30"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Publications */}
          <FadeIn delay={0.1}>
            <div className="max-w-4xl mx-auto mb-16">
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6">
                Publications
              </h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {filterOptions.map((option) => (
                  <FilterButton
                    key={option}
                    label={option}
                    active={pubFilter === option}
                    onClick={() => setPubFilter(option)}
                  />
                ))}
              </div>
              <div className="space-y-4">
                {filtered.map((pub, i) => (
                  <PublicationCard
                    key={pub.title}
                    publication={pub}
                    index={i}
                  />
                ))}
              </div>
              {filtered.length === 0 && (
                <p className="text-center text-text-muted dark:text-dark-text-muted py-8">
                  No publications found for this filter.
                </p>
              )}
            </div>
          </FadeIn>

          {/* Conference Presentations */}
          <FadeIn delay={0.15}>
            <div className="max-w-4xl mx-auto mb-16">
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6">
                Conference Presentations
              </h3>
              {conferencePresentations.map((conf) => (
                <div
                  key={conf.topic}
                  className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6"
                >
                  <h4 className="text-base font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-1">
                    {conf.conference}
                  </h4>
                  <p className="text-sm text-text-muted dark:text-dark-text-muted mb-2">
                    {conf.year}
                  </p>
                  <p className="text-sm text-text dark:text-dark-text">
                    <span className="font-medium">Topic:</span> {conf.topic}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Research Projects */}
          <FadeIn delay={0.2}>
            <div className="max-w-4xl mx-auto mb-16">
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6">
                Research Projects
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {researchProjects.map((project) => (
                  <div
                    key={project.title}
                    className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-text-muted dark:text-dark-text-muted">
                        {project.area}
                      </span>
                      <span
                        className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                          project.status === "completed"
                            ? "bg-success/10 text-success"
                            : "bg-warning/10 text-warning"
                        }`}
                      >
                        {project.status === "completed"
                          ? "Completed"
                          : "Ongoing"}
                      </span>
                    </div>
                    <h4 className="text-base font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-1">
                      {project.title}
                    </h4>
                    <p className="text-sm text-secondary dark:text-accent font-medium mb-2">
                      {project.role}
                    </p>
                    <p className="text-sm text-text-muted dark:text-dark-text-muted leading-relaxed">
                      {project.description}
                    </p>
                    {project.technologies && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-xs bg-secondary/10 dark:bg-secondary/20 text-secondary rounded font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Collaborations */}
          <FadeIn delay={0.3}>
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6 flex items-center gap-2">
                <FiUsers className="text-secondary" />
                Research Collaborations
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {researchCollaborations.map((collab) => (
                  <div
                    key={collab}
                    className="px-4 py-3 bg-white dark:bg-dark-surface rounded-lg border border-border dark:border-dark-border text-sm text-text dark:text-dark-text"
                  >
                    {collab}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </>
  );
}
