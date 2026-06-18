"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import ProjectCard from "@/components/ui/ProjectCard";
import FilterButton from "@/components/ui/FilterButton";
import { projects, projectCategories } from "@/data/projects";

export default function ProjectsContent() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? projects
      : projects.filter(
          (p) => p.category === filter || p.tags.includes(filter)
        );

  return (
    <>
      <PageHeader
        title="Projects Portfolio"
        subtitle="AI, NLP, and data science projects spanning research, industry, and education"
        breadcrumb="Projects"
      />

      <div className="section-padding">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {projectCategories.map((cat) => (
              <FilterButton
                key={cat}
                label={cat}
                active={filter === cat}
                onClick={() => setFilter(cat)}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-text-muted dark:text-dark-text-muted py-12">
              No projects found for this category.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
