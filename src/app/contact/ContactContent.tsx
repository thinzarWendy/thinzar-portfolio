"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
} from "react-icons/fi";
import {
  FaLinkedinIn,
  FaGithub,
  FaGoogleScholar,
  FaOrcid,
  FaResearchgate,
} from "react-icons/fa6";
import { SiHuggingface } from "react-icons/si";
import PageHeader from "@/components/ui/PageHeader";
import { personalInfo } from "@/data/personal";

const socialLinks = [
  { icon: FaLinkedinIn, href: personalInfo.socialLinks.linkedin, label: "LinkedIn" },
  { icon: FaGithub, href: personalInfo.socialLinks.github, label: "GitHub" },
  { icon: FaGoogleScholar, href: personalInfo.socialLinks.googleScholar, label: "Google Scholar" },
  { icon: FaOrcid, href: personalInfo.socialLinks.orcid, label: "ORCID" },
  { icon: FaResearchgate, href: personalInfo.socialLinks.researchGate, label: "ResearchGate" },
  { icon: SiHuggingface, href: personalInfo.socialLinks.huggingFace, label: "Hugging Face" },
];

export default function ContactContent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`;
    window.open(mailtoLink);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      <PageHeader
        title="Get In Touch"
        subtitle="I welcome opportunities for research collaboration, academic partnerships, and AI consulting"
        breadcrumb="Contact"
      />

      <div className="section-padding">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6">
                <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-center gap-3 text-text dark:text-dark-text hover:text-secondary dark:hover:text-accent transition-colors"
                  >
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-secondary/10 dark:bg-secondary/20">
                      <FiMail className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs text-text-muted dark:text-dark-text-muted">
                        Email
                      </p>
                      <p className="text-sm font-medium">
                        {personalInfo.email}
                      </p>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 text-text dark:text-dark-text">
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-secondary/10 dark:bg-secondary/20">
                      <FiPhone className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs text-text-muted dark:text-dark-text-muted">
                        Phone
                      </p>
                      <p className="text-sm font-medium">
                        {personalInfo.phone}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-text dark:text-dark-text">
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-secondary/10 dark:bg-secondary/20">
                      <FiMapPin className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs text-text-muted dark:text-dark-text-muted">
                        Location
                      </p>
                      <p className="text-sm font-medium">
                        {personalInfo.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Academic Profiles */}
              <div className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6">
                <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-4">
                  Academic &amp; Professional Profiles
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center gap-2 p-3 rounded-lg bg-surface dark:bg-dark-bg hover:bg-secondary/10 dark:hover:bg-accent/10 transition-colors group"
                    >
                      <social.icon className="w-5 h-5 text-text-muted dark:text-dark-text-muted group-hover:text-secondary dark:group-hover:text-accent transition-colors" />
                      <span className="text-xs text-text-muted dark:text-dark-text-muted group-hover:text-secondary dark:group-hover:text-accent">
                        {social.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-3"
            >
              <div className="bg-white dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-6 lg:p-8">
                <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-primary dark:text-white mb-6">
                  Send a Message
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-text dark:text-dark-text mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border dark:border-dark-border bg-surface dark:bg-dark-bg text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-secondary/50 dark:focus:ring-accent/50 focus:border-secondary dark:focus:border-accent transition-colors text-sm"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text dark:text-dark-text mb-1.5">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-lg border border-border dark:border-dark-border bg-surface dark:bg-dark-bg text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-secondary/50 dark:focus:ring-accent/50 focus:border-secondary dark:focus:border-accent transition-colors text-sm"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text dark:text-dark-text mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-lg border border-border dark:border-dark-border bg-surface dark:bg-dark-bg text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-secondary/50 dark:focus:ring-accent/50 focus:border-secondary dark:focus:border-accent transition-colors text-sm"
                      placeholder="Research Collaboration Inquiry"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text dark:text-dark-text mb-1.5">
                      Message
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-lg border border-border dark:border-dark-border bg-surface dark:bg-dark-bg text-text dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-secondary/50 dark:focus:ring-accent/50 focus:border-secondary dark:focus:border-accent transition-colors text-sm resize-none"
                      placeholder="Your message..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-primary dark:bg-accent text-white dark:text-primary font-semibold rounded-lg hover:bg-primary/90 dark:hover:bg-accent-hover transition-all duration-200 shadow-sm"
                  >
                    {submitted ? (
                      "Opening email client..."
                    ) : (
                      <>
                        <FiSend className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
