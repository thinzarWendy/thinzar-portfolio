import type { Metadata } from "next";
import ResearchContent from "./ResearchContent";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research portfolio of Thinzar Aung Win — publications, research projects, and contributions in NLP, LLMs, Myanmar language processing, and AI.",
};

export default function ResearchPage() {
  return <ResearchContent />;
}
