// SEO: See docs/seo.md; update it if this file's functionality changes.
import type { Metadata } from "next";
import PortfolioHome from "@/components/portfolio-home";
import { site, siteKeywords } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: site.title,
  },
  description: site.description,
  keywords: [...siteKeywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "/",
    title: site.title,
    description: site.description,
    siteName: site.name,
    images: [
      {
        url: site.image.path,
        width: site.image.width,
        height: site.image.height,
        alt: site.image.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.image.path],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      alternateName: "Lukas Stinson Portfolio",
      description: site.description,
      inLanguage: "en-CA",
      publisher: {
        "@id": `${site.url}/#person`,
      },
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profile`,
      url: site.url,
      name: site.title,
      description: site.description,
      inLanguage: "en-CA",
      isPartOf: {
        "@id": `${site.url}/#website`,
      },
      mainEntity: {
        "@id": `${site.url}/#person`,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${site.url}${site.portrait.path}`,
        contentUrl: `${site.url}${site.portrait.path}`,
        width: site.portrait.width,
        height: site.portrait.height,
        caption: site.portrait.alt,
      },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      givenName: "Lukas",
      familyName: "Stinson",
      url: site.url,
      image: `${site.url}${site.portrait.path}`,
      jobTitle: "Software Developer and Technology Consultant",
      description:
        "Software developer and technology consultant building full-stack products, cloud infrastructure, data pipelines, integrations, and automation for businesses.",
      email: site.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.locality,
        addressRegion: site.location.region,
        addressCountry: site.location.country,
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Victoria",
      },
      sameAs: [site.linkedIn, site.gitHub],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "certification",
          name: "AWS Certified Solutions Architect - Associate",
          recognizedBy: {
            "@type": "Organization",
            name: "Amazon Web Services (AWS)",
            url: "https://aws.amazon.com/certification/",
          },
          url: "https://www.credly.com/badges/531e91de-9036-4d21-a258-7ca1e1daa68a",
        },
      ],
      knowsAbout: [
        "AWS",
        "Cloud Infrastructure",
        "Data Engineering",
        "Full Stack Development",
        "Business Automation",
        "Software Integrations",
        "Business Software",
        "Automated Reporting",
        "Practical AI",
        "Next.js",
        "PostgreSQL",
        "Python",
        "React",
        "SQL",
        "TypeScript",
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioHome />
    </>
  );
}
