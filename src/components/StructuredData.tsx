import { personalInfo } from "@/data/personal";
import { publications } from "@/data/research";

function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    jobTitle: "Lecturer in Computer Science",
    description: personalInfo.bio,
    email: personalInfo.email,
    telephone: personalInfo.phone,
    url: "https://thinzar-aung-win.vercel.app",
    image: "https://thinzar-aung-win.vercel.app/profile.jpg",
    sameAs: [
      personalInfo.socialLinks.linkedin,
      personalInfo.socialLinks.github,
      personalInfo.socialLinks.googleScholar,
      personalInfo.socialLinks.orcid,
      personalInfo.socialLinks.researchGate,
      personalInfo.socialLinks.huggingFace,
    ],
    affiliation: {
      "@type": "Organization",
      name: "Stamford International University",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bangkok",
        addressCountry: "TH",
      },
    },
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "Khon Kaen University",
      },
      {
        "@type": "EducationalOrganization",
        name: "Stamford International University",
      },
      {
        "@type": "EducationalOrganization",
        name: "Technological University (Mandalay)",
      },
    ],
    knowsAbout: [
      "Natural Language Processing",
      "Large Language Models",
      "Machine Learning",
      "Data Science",
      "Myanmar NLP",
      "Artificial Intelligence",
    ],
  };
}

function getPublicationsSchema() {
  return publications.map((pub) => ({
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: pub.title,
    author: pub.authors.split(", ").map((name) => ({
      "@type": "Person",
      name: name.trim(),
    })),
    datePublished: String(pub.year),
    isPartOf: {
      "@type": pub.type === "journal" ? "Periodical" : "Event",
      name: pub.venue,
    },
  }));
}

export default function StructuredData() {
  const personSchema = getPersonSchema();
  const publicationsSchema = getPublicationsSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      {publicationsSchema.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
