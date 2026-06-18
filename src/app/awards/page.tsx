import type { Metadata } from "next";
import AwardsContent from "./AwardsContent";

export const metadata: Metadata = {
  title: "Certifications & Awards",
  description:
    "Certifications and awards of Thinzar Aung Win — AWS certifications, academic scholarships, and professional achievements in AI research.",
};

export default function AwardsPage() {
  return <AwardsContent />;
}
