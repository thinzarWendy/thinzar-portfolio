"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { Skill } from "@/lib/types";

interface SkillBarProps {
  skill: Skill;
  delay?: number;
}

export default function SkillBar({ skill, delay = 0 }: SkillBarProps) {
  const [width, setWidth] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => setWidth(skill.percentage), delay);
      return () => clearTimeout(timer);
    }
  }, [inView, skill.percentage, delay]);

  const proficiencyColor = {
    Expert: "from-secondary to-accent",
    Advanced: "from-secondary to-secondary",
    Intermediate: "from-secondary/70 to-secondary",
    Beginner: "from-text-muted to-text-muted",
  };

  return (
    <div ref={ref} className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-text dark:text-dark-text">
          {skill.name}
        </span>
        <span className="text-xs font-medium text-text-muted dark:text-dark-text-muted px-2 py-0.5 bg-surface dark:bg-dark-bg rounded">
          {skill.proficiency}
        </span>
      </div>
      <div className="h-2 bg-surface dark:bg-dark-bg rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${proficiencyColor[skill.proficiency]} transition-all duration-1000 ease-out`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
