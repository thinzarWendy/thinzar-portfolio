"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiCode,
  FiCpu,
  FiBarChart2,
  FiCloud,
  FiGlobe,
  FiDatabase,
  FiTool,
  FiUser,
} from "react-icons/fi";
import PageHeader from "@/components/ui/PageHeader";
import SkillBar from "@/components/ui/SkillBar";
import { skillCategories } from "@/data/skills";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  code: FiCode,
  brain: FiCpu,
  chart: FiBarChart2,
  cloud: FiCloud,
  globe: FiGlobe,
  database: FiDatabase,
  wrench: FiTool,
  user: FiUser,
};

export default function SkillsContent() {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <>
      <PageHeader
        title="Technical Skills"
        subtitle="A comprehensive toolkit spanning AI/ML, data science, cloud platforms, and software development"
        breadcrumb="Skills"
      />

      <div className="section-padding">
        <div className="container-custom">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {skillCategories.map((cat, i) => {
              const Icon = iconMap[cat.icon] || FiCode;
              return (
                <button
                  key={cat.category}
                  onClick={() => setActiveTab(i)}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    activeTab === i
                      ? "bg-secondary text-white dark:bg-accent dark:text-primary shadow-sm"
                      : "bg-surface dark:bg-dark-surface text-text-muted dark:text-dark-text-muted hover:bg-secondary/10 dark:hover:bg-accent/10 border border-border dark:border-dark-border"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{cat.category}</span>
                </button>
              );
            })}
          </div>

          {/* Active Category Skills */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-8">
              <div className="flex items-center gap-3 mb-6">
                {(() => {
                  const Icon =
                    iconMap[skillCategories[activeTab].icon] || FiCode;
                  return (
                    <Icon className="w-6 h-6 text-secondary dark:text-accent" />
                  );
                })()}
                <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white">
                  {skillCategories[activeTab].category}
                </h3>
              </div>
              {skillCategories[activeTab].skills.map((skill, i) => (
                <SkillBar key={skill.name} skill={skill} delay={i * 100} />
              ))}
            </div>
          </motion.div>

          {/* All Skills Overview */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-8 text-center">
              Skills Overview
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {skillCategories.map((cat) => {
                const Icon = iconMap[cat.icon] || FiCode;
                const expertCount = cat.skills.filter(
                  (s) => s.proficiency === "Expert"
                ).length;
                const advancedCount = cat.skills.filter(
                  (s) => s.proficiency === "Advanced"
                ).length;
                return (
                  <div
                    key={cat.category}
                    className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-5 text-center hover:shadow-md transition-shadow"
                  >
                    <Icon className="w-8 h-8 text-secondary dark:text-accent mx-auto mb-3" />
                    <h4 className="text-sm font-bold text-primary dark:text-white mb-2">
                      {cat.category}
                    </h4>
                    <p className="text-xs text-text-muted dark:text-dark-text-muted">
                      {expertCount} Expert &middot; {advancedCount} Advanced
                    </p>
                    <p className="text-xs text-text-muted dark:text-dark-text-muted">
                      {cat.skills.length} total skills
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
