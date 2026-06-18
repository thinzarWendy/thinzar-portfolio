"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ReactNode } from "react";

interface TimelineItemProps {
  title: string;
  subtitle: string;
  location: string;
  duration: string;
  children: ReactNode;
  icon?: ReactNode;
  index: number;
}

export default function TimelineItem({
  title,
  subtitle,
  location,
  duration,
  children,
  icon,
  index,
}: TimelineItemProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative pl-8 pb-10 last:pb-0 border-l-2 border-border dark:border-dark-border last:border-transparent"
    >
      <div className="absolute left-0 top-0 w-4 h-4 -translate-x-[9px] rounded-full bg-secondary dark:bg-accent border-4 border-white dark:border-dark-bg" />
      <div className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6 hover:shadow-md transition-shadow duration-300">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white">
              {title}
            </h3>
            <p className="text-secondary dark:text-accent font-medium text-sm">
              {subtitle}
            </p>
          </div>
          {icon && (
            <div className="text-secondary dark:text-accent">{icon}</div>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-text-muted dark:text-dark-text-muted mb-4">
          <span>{location}</span>
          <span>&middot;</span>
          <span>{duration}</span>
        </div>
        {children}
      </div>
    </motion.div>
  );
}
