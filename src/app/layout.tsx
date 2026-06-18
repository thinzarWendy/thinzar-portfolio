import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = {
  title: {
    default: "Thinzar Aung Win | Lecturer in CS & AI Researcher",
    template: "%s | Thinzar Aung Win",
  },
  description:
    "Academic portfolio of Thinzar Aung Win — Lecturer in Computer Science, Senior AI Engineer, and NLP & LLM Researcher at Stamford International University, Bangkok, Thailand.",
  keywords: [
    "Thinzar Aung Win",
    "AI Researcher",
    "NLP Researcher",
    "Myanmar NLP Researcher",
    "Lecturer in Computer Science",
    "Senior AI Engineer",
    "Large Language Models",
    "Myanmar Large Language Model",
    "Data Science Researcher",
    "Stamford International University",
    "Metaheuristic Optimization Algorithms",
    "Educational Technology Researcher",
  ],
  authors: [{ name: "Thinzar Aung Win" }],
  creator: "Thinzar Aung Win",
  metadataBase: new URL("https://thinzar-aung-win.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Thinzar Aung Win — Academic Portfolio",
    title: "Thinzar Aung Win | Lecturer in CS & AI Researcher",
    description:
      "Academic portfolio of Thinzar Aung Win — Lecturer in Computer Science, Senior AI Engineer, and NLP & LLM Researcher.",
    images: [
      {
        url: "/profile.jpg",
        width: 600,
        height: 600,
        alt: "Thinzar Aung Win",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Thinzar Aung Win | Lecturer in CS & AI Researcher",
    description:
      "Academic portfolio — Lecturer in Computer Science, Senior AI Engineer, and NLP & LLM Researcher.",
    images: ["/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "https://thinzar-aung-win.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <StructuredData />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-accent focus:text-primary focus:rounded-lg focus:font-semibold"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1 pt-16 lg:pt-18">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
