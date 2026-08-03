import { profile, experience, education, skills } from "@/data/portfolio";

export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ambala",
      addressRegion: "Haryana",
      addressCountry: "IN",
    },
    url: "https://my-portfolio-drab-phi-96.vercel.app/",
    sameAs: [profile.linkedin, profile.github],
    alumniOf: education.map((e) => ({
      "@type": "EducationalOrganization",
      name: e.school,
    })),
    worksFor: {
      "@type": "Organization",
      name: experience[0]?.company,
    },
    knowsAbout: skills.flatMap((g) => g.items),
    description: profile.summary,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
