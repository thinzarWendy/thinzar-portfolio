"use client";

import { FiBriefcase, FiAward } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa6";
import PageHeader from "@/components/ui/PageHeader";
import TimelineItem from "@/components/ui/TimelineItem";
import { education } from "@/data/education";
import { experience } from "@/data/experience";

export default function JourneyContent() {
  return (
    <>
      <PageHeader
        title="My Journey"
        subtitle="Education and professional experience across academia, research, and industry"
        breadcrumb="Journey"
      />

      <div className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {/* Experience */}
            <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-8 flex items-center gap-3">
              <FiBriefcase className="text-secondary" />
              Professional Experience
            </h3>
            <div className="mb-16">
              {experience.map((exp, i) => (
                <TimelineItem
                  key={exp.title + exp.organization}
                  title={exp.title}
                  subtitle={exp.organization}
                  location={exp.location}
                  duration={exp.duration}
                  index={i}
                >
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold text-text dark:text-dark-text mb-2">
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-1">
                        {exp.responsibilities.map((r, j) => (
                          <li
                            key={j}
                            className="text-sm text-text-muted dark:text-dark-text-muted flex items-start gap-2"
                          >
                            <span className="text-secondary dark:text-accent mt-1.5 flex-shrink-0">
                              &bull;
                            </span>
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {exp.accomplishments.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-text dark:text-dark-text mb-2">
                          Key Accomplishments
                        </h4>
                        <ul className="space-y-1">
                          {exp.accomplishments.map((a, j) => (
                            <li
                              key={j}
                              className="text-sm text-text-muted dark:text-dark-text-muted flex items-start gap-2"
                            >
                              <span className="text-accent mt-1.5 flex-shrink-0">
                                &bull;
                              </span>
                              {a}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {exp.technologies && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {exp.technologies.map((tech) => (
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
                </TimelineItem>
              ))}
            </div>

            {/* Education */}
            <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-8 flex items-center gap-3">
              <FaGraduationCap className="text-accent" />
              Education
            </h3>
            <div>
              {education.map((edu, i) => (
                <TimelineItem
                  key={edu.degree}
                  title={edu.degree}
                  subtitle={edu.university}
                  location={edu.location}
                  duration={edu.years}
                  icon={<FaGraduationCap className="w-5 h-5" />}
                  index={i}
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <FiAward className="w-4 h-4 text-accent" />
                      <span className="text-sm font-semibold text-primary dark:text-white">
                        GPA: {edu.gpa}
                      </span>
                    </div>
                    {edu.thesis && (
                      <div>
                        <h4 className="text-sm font-semibold text-text dark:text-dark-text mb-1">
                          Thesis
                        </h4>
                        <p className="text-sm text-text-muted dark:text-dark-text-muted italic">
                          {edu.thesis}
                        </p>
                      </div>
                    )}
                    {edu.achievements.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-text dark:text-dark-text mb-1">
                          Achievements
                        </h4>
                        <ul className="space-y-1">
                          {edu.achievements.map((a, j) => (
                            <li
                              key={j}
                              className="text-sm text-text-muted dark:text-dark-text-muted flex items-start gap-2"
                            >
                              <span className="text-accent mt-1.5 flex-shrink-0">
                                &bull;
                              </span>
                              {a}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {edu.specializations.map((spec) => (
                        <span
                          key={spec}
                          className="px-2 py-0.5 text-xs bg-accent/10 text-accent rounded font-medium"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </TimelineItem>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
