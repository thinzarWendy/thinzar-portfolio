import type { Metadata } from "next";
import ProjectsContent from "./ProjectsContent";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects portfolio of Thinzar Aung Win — AI, NLP, LLM, and data science projects including Myanmar's first LLM and resume screening AI.",
};

export default function ProjectsPage() {
  return <ProjectsContent />;
}
