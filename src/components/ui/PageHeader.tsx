"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumb?: string;
}

export default function PageHeader({
  title,
  subtitle,
  breadcrumb,
}: PageHeaderProps) {
  return (
    <section className="relative bg-primary dark:bg-dark-surface overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
      </div>
      <div className="container-custom relative z-10 py-14 md:py-18">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {breadcrumb && (
            <p className="text-xs uppercase tracking-widest text-white/40 font-semibold mb-2">
              Home &middot; {breadcrumb}
            </p>
          )}
          <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-heading)] text-white mb-3">
            {title}
          </h1>
          <p className="text-base text-white/60 max-w-2xl">{subtitle}</p>
        </motion.div>
      </div>
      <div className="h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent" />
    </section>
  );
}
