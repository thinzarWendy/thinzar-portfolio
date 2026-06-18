import type { Metadata } from "next";
import SkillsContent from "./SkillsContent";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills of Thinzar Aung Win — Python, AI/ML, NLP, LLMs, data science, cloud platforms, and web development.",
};

export default function SkillsPage() {
  return <SkillsContent />;
}
