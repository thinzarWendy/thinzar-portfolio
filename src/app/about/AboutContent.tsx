"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  FiTarget,
  FiBookOpen,
  FiTrendingUp,
  FiEye,
  FiUsers,
} from "react-icons/fi";
import PageHeader from "@/components/ui/PageHeader";
import { personalInfo } from "@/data/personal";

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

export default function AboutContent() {
  return (
    <>
      <PageHeader
        title="About Me"
        subtitle="Bridging AI Research and Education"
        breadcrumb="About"
      />

      <div className="section-padding">
        <div className="container-custom">
          {/* Profile Introduction with Photo */}
          <FadeIn>
            <div className="max-w-4xl mx-auto mb-16">
              <div className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-8">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-shrink-0 mx-auto md:mx-0">
                    <div className="relative w-40 h-40 rounded-xl overflow-hidden shadow-lg">
                      <Image
                        src="/profile.jpg"
                        alt="Thinzar Aung Win"
                        fill
                        className="object-cover object-top"
                        sizes="160px"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-1">
                      {personalInfo.name}
                    </h3>
                    <p className="text-sm text-secondary dark:text-accent font-medium mb-4">
                      {personalInfo.title}
                    </p>
                    {personalInfo.introduction.split("\n\n").map((para, i) => (
                      <p
                        key={i}
                        className="text-text dark:text-dark-text leading-relaxed mb-3 last:mb-0 text-sm"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Research Interests */}
          <FadeIn delay={0.1}>
            <div className="max-w-4xl mx-auto mb-16">
              <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6 flex items-center gap-2">
                <FiTarget className="text-secondary" />
                Research Interests
              </h3>
              <div className="flex flex-wrap gap-3">
                {personalInfo.researchInterests.map((interest) => (
                  <span
                    key={interest}
                    className="px-4 py-2 bg-secondary/10 dark:bg-secondary/20 text-secondary dark:text-secondary rounded-lg text-sm font-medium border border-secondary/20 dark:border-secondary/30 hover:bg-secondary/20 dark:hover:bg-secondary/30 transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Teaching Philosophy */}
          <FadeIn delay={0.2}>
            <div className="max-w-4xl mx-auto mb-16">
              <div className="bg-surface dark:bg-dark-bg rounded-xl p-8 border-l-4 border-accent">
                <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-4 flex items-center gap-2">
                  <FiBookOpen className="text-accent" />
                  Teaching Philosophy
                </h3>
                {personalInfo.teachingPhilosophy.split("\n\n").map((para, i) => (
                  <p
                    key={i}
                    className="text-text dark:text-dark-text leading-relaxed mb-4 last:mb-0"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Career Goals */}
          <FadeIn delay={0.3}>
            <div className="max-w-4xl mx-auto mb-16">
              <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6 flex items-center gap-2">
                <FiTrendingUp className="text-secondary" />
                Career Goals (Next 3–5 Years)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {personalInfo.careerGoals.map((goal, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 bg-white dark:bg-dark-surface rounded-lg border border-border dark:border-dark-border p-4"
                  >
                    <div className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-full bg-accent/10 text-accent text-sm font-bold">
                      {i + 1}
                    </div>
                    <p className="text-sm text-text dark:text-dark-text leading-relaxed">
                      {goal}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Professional Vision */}
          <FadeIn delay={0.4}>
            <div className="max-w-4xl mx-auto mb-16">
              <div className="bg-gradient-to-br from-primary to-secondary dark:from-dark-surface dark:to-dark-bg rounded-xl p-8 text-white">
                <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] mb-4 flex items-center gap-2">
                  <FiEye className="text-accent" />
                  Professional Vision
                </h3>
                {personalInfo.professionalVision
                  .split("\n\n")
                  .map((para, i) => (
                    <p
                      key={i}
                      className="text-white/85 leading-relaxed mb-4 last:mb-0"
                    >
                      {para}
                    </p>
                  ))}
              </div>
            </div>
          </FadeIn>

          {/* Collaboration Opportunities */}
          <FadeIn delay={0.5}>
            <div className="max-w-4xl mx-auto">
              <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6 flex items-center gap-2">
                <FiUsers className="text-secondary" />
                Collaboration Opportunities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {personalInfo.collaborationOpportunities.map((opp) => (
                  <div
                    key={opp}
                    className="text-center px-4 py-3 bg-white dark:bg-dark-surface rounded-lg border border-border dark:border-dark-border text-sm font-medium text-text dark:text-dark-text hover:border-accent dark:hover:border-accent transition-colors"
                  >
                    {opp}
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
