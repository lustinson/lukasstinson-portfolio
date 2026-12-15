// SEO: See docs/seo.md; update it if this file's functionality changes.
import type { Metadata } from "next";
import { VictoriaConsultingPage } from "@/components/victoria-consulting-page";
import { site } from "@/lib/site";
import { victoriaConsulting } from "@/lib/victoria-consulting";

const pageUrl = `${site.url}${victoriaConsulting.path}`;

export const metadata: Metadata = {
  title: {
    absolute: victoriaConsulting.title,
  },
  description: victoriaConsulting.description,
  alternates: {
    canonical: victoriaConsulting.path,
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: victoriaConsulting.path,
    title: victoriaConsulting.title,
    description: victoriaConsulting.description,
    siteName: site.name,
    images: [
      {
        url: site.image.path,
        alt: site.image.alt,
        type: site.image.type,
        width: site.image.width,
        height: site.image.height,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: victoriaConsulting.title,
    description: victoriaConsulting.description,
    images: [site.image.path],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}/#webpage`,
      url: pageUrl,
      name: victoriaConsulting.title,
      description: victoriaConsulting.description,
      inLanguage: "en-CA",
      isPartOf: {
        "@id": `${site.url}/#website`,
      },
      breadcrumb: {
        "@id": `${pageUrl}/#breadcrumb`,
      },
      mainEntity: {
        "@id": `${pageUrl}/#service`,
      },
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}/#service`,
      name: "Software and automation consulting for Victoria small businesses",
      serviceType: [
        "Business automation",
        "Software integrations",
        "Custom software",
        "Data reporting",
        "Practical AI implementation",
        "Ongoing support for delivered systems",
      ],
      description: victoriaConsulting.description,
      url: pageUrl,
      provider: {
        "@id": `${site.url}/#person`,
      },
      areaServed: [
        {
          "@type": "City",
          name: "Victoria",
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "British Columbia",
          },
        },
        {
          "@type": "Place",
          name: "Greater Victoria",
        },
      ],
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Small business owners and independent operators",
      },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      givenName: "Lukas",
      familyName: "Stinson",
      url: site.url,
      jobTitle: "Independent Software and Technology Consultant",
      description:
        "Independent software and technology consultant based in Victoria, BC, helping small businesses connect their tools, automate workflows, and build maintainable systems.",
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.locality,
        addressRegion: site.location.region,
        addressCountry: site.location.country,
      },
      sameAs: [site.linkedIn, site.gitHub],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: site.url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Victoria software consulting",
          item: pageUrl,
        },
      ],
    },
  ],
};

export default function VictoriaConsultingRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <VictoriaConsultingPage />
    </>
  );
}
