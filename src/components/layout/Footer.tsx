import Link from "next/link";
import {
  FaLinkedinIn,
  FaGithub,
  FaGoogleScholar,
  FaOrcid,
  FaResearchgate,
} from "react-icons/fa6";
import { SiHuggingface } from "react-icons/si";
import { personalInfo } from "@/data/personal";

const socialLinks = [
  {
    icon: FaLinkedinIn,
    href: personalInfo.socialLinks.linkedin,
    label: "LinkedIn",
  },
  { icon: FaGithub, href: personalInfo.socialLinks.github, label: "GitHub" },
  {
    icon: FaGoogleScholar,
    href: personalInfo.socialLinks.googleScholar,
    label: "Google Scholar",
  },
  { icon: FaOrcid, href: personalInfo.socialLinks.orcid, label: "ORCID" },
  {
    icon: FaResearchgate,
    href: personalInfo.socialLinks.researchGate,
    label: "ResearchGate",
  },
  {
    icon: SiHuggingface,
    href: personalInfo.socialLinks.huggingFace,
    label: "Hugging Face",
  },
];

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Research", href: "/research" },
  { label: "Projects", href: "/projects" },
  { label: "Teaching", href: "/teaching" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-primary dark:bg-dark-surface text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-1 mb-4">
              <span className="text-2xl font-bold font-[family-name:var(--font-heading)]">
                T
              </span>
              <span className="text-2xl font-bold font-[family-name:var(--font-heading)] text-accent">
                A
              </span>
              <span className="text-2xl font-bold font-[family-name:var(--font-heading)] text-secondary">
                W
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              {personalInfo.tagline}
            </p>
            <p className="text-white/50 text-sm">
              {personalInfo.location}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Connect
            </h3>
            <div className="flex flex-wrap gap-3 mb-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-accent hover:text-primary transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-white/70 hover:text-accent transition-colors text-sm"
            >
              {personalInfo.email}
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            &copy; {new Date().getFullYear()} Thinzar Aung Win. All rights
            reserved.
          </p>
          <p className="text-white/40 text-xs">
            Lecturer in Computer Science | Senior AI Engineer | NLP &amp; LLM
            Researcher
          </p>
        </div>
      </div>
    </footer>
  );
}
