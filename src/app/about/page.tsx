import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Thinzar Aung Win — her research interests, teaching philosophy, career goals, and professional vision in AI and NLP.",
};

export default function AboutPage() {
  return <AboutContent />;
}
