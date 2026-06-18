import type { Metadata } from "next";
import TeachingContent from "./TeachingContent";

export const metadata: Metadata = {
  title: "Teaching",
  description:
    "Teaching portfolio of Thinzar Aung Win — 20+ courses in CS, AI, and IT, 50+ supervised student projects, and innovative teaching approaches.",
};

export default function TeachingPage() {
  return <TeachingContent />;
}
