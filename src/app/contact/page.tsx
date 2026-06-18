import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Thinzar Aung Win for research collaboration, academic partnerships, AI consulting, and student research supervision.",
};

export default function ContactPage() {
  return <ContactContent />;
}
