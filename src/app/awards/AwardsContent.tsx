"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiAward, FiExternalLink } from "react-icons/fi";
import { FaCertificate } from "react-icons/fa6";
import PageHeader from "@/components/ui/PageHeader";
import { certifications, awards } from "@/data/certifications";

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

export default function AwardsContent() {
  const typeColor = {
    academic: "bg-secondary/10 text-secondary",
    professional: "bg-accent/10 text-accent",
    research: "bg-success/10 text-success",
  };

  return (
    <>
      <PageHeader
        title="Certifications & Awards"
        subtitle="Professional certifications, academic honors, and research milestones"
        breadcrumb="Certifications & Awards"
      />

      <div className="section-padding">
        <div className="container-custom">
          {/* Certifications */}
          <FadeIn>
            <div className="max-w-4xl mx-auto mb-16">
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-8 flex items-center gap-3">
                <FaCertificate className="text-accent" />
                Professional Certifications
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6 hover:shadow-lg hover:border-accent/30 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-accent/10">
                        <FaCertificate className="w-6 h-6 text-accent" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-1">
                          {cert.name}
                        </h4>
                        <p className="text-sm text-secondary dark:text-accent font-medium mb-1">
                          {cert.organization}
                        </p>
                        <p className="text-xs text-text-muted dark:text-dark-text-muted mb-3">
                          Issued: {cert.date}
                        </p>
                        <p className="text-sm text-text-muted dark:text-dark-text-muted leading-relaxed mb-3">
                          {cert.description}
                        </p>
                        {cert.credentialLink && (
                          <a
                            href={cert.credentialLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm text-secondary dark:text-accent hover:underline font-medium"
                          >
                            <FiExternalLink className="w-3.5 h-3.5" />
                            Verify Credential
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Awards & Achievements */}
          <FadeIn delay={0.2}>
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-8 flex items-center gap-3">
                <FiAward className="text-secondary" />
                Awards &amp; Achievements
              </h3>
              <div className="space-y-4">
                {awards.map((award, i) => (
                  <motion.div
                    key={award.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6 hover:border-secondary/30 dark:hover:border-accent/30 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-accent/10">
                        <FiAward className="w-5 h-5 text-accent" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h4 className="text-base font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white">
                            {award.title}
                          </h4>
                          <span
                            className={`px-2 py-0.5 text-xs font-medium rounded-full ${typeColor[award.type]}`}
                          >
                            {award.type}
                          </span>
                        </div>
                        <p className="text-sm text-secondary dark:text-accent font-medium">
                          {award.organization} &middot; {award.year}
                        </p>
                        <p className="text-sm text-text-muted dark:text-dark-text-muted mt-2 leading-relaxed">
                          {award.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </>
  );
}
