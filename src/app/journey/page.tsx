import type { Metadata } from "next";
import JourneyContent from "./JourneyContent";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "Education and professional experience of Thinzar Aung Win — from Myanmar to Thailand, spanning academia, AI research, and industry.",
};

export default function JourneyPage() {
  return <JourneyContent />;
}
