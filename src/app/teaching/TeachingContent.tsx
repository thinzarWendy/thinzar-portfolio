"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FiBook,
  FiUsers,
  FiCpu,
  FiLayers,
} from "react-icons/fi";
import PageHeader from "@/components/ui/PageHeader";
import {
  courses,
  courseCategories,
  programs,
  teachingInnovations,
  supervisionAreas,
  representativeProjects,
} from "@/data/teaching";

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

export default function TeachingContent() {
  return (
    <>
      <PageHeader
        title="Teaching Portfolio"
        subtitle="Empowering the next generation of technology professionals through practical, innovative education"
        breadcrumb="Teaching"
      />

      <div className="section-padding">
        <div className="container-custom">
          {/* Quick Stats */}
          <FadeIn>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16">
              {[
                { icon: FiBook, value: "20+", label: "Courses Taught" },
                { icon: FiUsers, value: "50+", label: "Projects Supervised" },
                { icon: FiLayers, value: "4", label: "Programs" },
                { icon: FiCpu, value: "3+", label: "Institutions" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6"
                >
                  <stat.icon className="w-8 h-8 text-secondary dark:text-accent mx-auto mb-2" />
                  <div className="text-2xl font-bold text-primary dark:text-white font-[family-name:var(--font-heading)]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-muted dark:text-dark-text-muted uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Courses by Category */}
          <FadeIn delay={0.1}>
            <div className="max-w-4xl mx-auto mb-16">
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6">
                Courses Taught
              </h3>
              <div className="space-y-6">
                {courseCategories.map((cat) => {
                  const catCourses = courses.filter((c) => c.category === cat);
                  return (
                    <div key={cat}>
                      <h4 className="text-sm font-semibold text-secondary dark:text-accent uppercase tracking-wider mb-3">
                        {cat}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {catCourses.map((course) => (
                          <div
                            key={course.name}
                            className="flex items-center gap-2 px-4 py-3 bg-white dark:bg-dark-surface rounded-lg border border-border dark:border-dark-border text-sm text-text dark:text-dark-text"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary dark:bg-accent flex-shrink-0" />
                            {course.name}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeIn>

          {/* Academic Programs */}
          <FadeIn delay={0.2}>
            <div className="max-w-4xl mx-auto mb-16">
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6">
                Academic Programs
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {programs.map((program) => (
                  <div
                    key={program}
                    className="px-4 py-3 bg-accent/5 dark:bg-accent/10 rounded-lg border border-accent/20 text-sm font-medium text-text dark:text-dark-text"
                  >
                    {program}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Student Supervision */}
          <FadeIn delay={0.3}>
            <div className="max-w-4xl mx-auto mb-16">
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6">
                Student Supervision
              </h3>
              <div className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6">
                <p className="text-text dark:text-dark-text mb-4">
                  Supervised <strong>50+ undergraduate projects</strong> across:
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {supervisionAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1.5 bg-secondary/10 dark:bg-secondary/20 text-secondary rounded-lg text-sm font-medium"
                    >
                      {area}
                    </span>
                  ))}
                </div>
                <h4 className="text-sm font-semibold text-text dark:text-dark-text mb-3">
                  Representative Project Areas
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {representativeProjects.map((project) => (
                    <div
                      key={project}
                      className="px-3 py-2 bg-surface dark:bg-dark-bg rounded text-xs text-text-muted dark:text-dark-text-muted text-center"
                    >
                      {project}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Teaching Innovation */}
          <FadeIn delay={0.4}>
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6">
                Teaching Innovation
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {teachingInnovations.map((innovation) => (
                  <div
                    key={innovation.title}
                    className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6"
                  >
                    <h4 className="text-base font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-3">
                      {innovation.title}
                    </h4>
                    <ul className="space-y-2">
                      {innovation.items.map((item, i) => (
                        <li
                          key={i}
                          className="text-sm text-text-muted dark:text-dark-text-muted flex items-start gap-2"
                        >
                          <span className="text-accent mt-1 flex-shrink-0">
                            &bull;
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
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
