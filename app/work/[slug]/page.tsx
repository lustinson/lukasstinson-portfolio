import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/case-study-view";
import { getCaseStudy } from "@/lib/case-studies";
import { projects } from "@/lib/portfolio-data";
import { site } from "@/lib/site";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  const caseStudy = getCaseStudy(slug);

  if (!project || !caseStudy) {
    notFound();
  }

  const canonicalPath = `/work/${project.slug}`;
  const image = project.desktopPreview ?? site.image.path;

  return {
    title: `${project.name} Case Study`,
    description: caseStudy.description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "article",
      locale: "en_CA",
      url: canonicalPath,
      title: `${project.name} Case Study | Lukas Stinson`,
      description: caseStudy.description,
      siteName: site.name,
      images: [{ url: image, alt: `${project.name} website preview` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} Case Study | Lukas Stinson`,
      description: caseStudy.description,
      images: [image],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  const caseStudy = getCaseStudy(slug);

  if (!project || !caseStudy) {
    notFound();
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: `${project.name} Case Study`,
        description: caseStudy.description,
        url: `${site.url}/work/${project.slug}`,
        image: project.desktopPreview
          ? `${site.url}${project.desktopPreview}`
          : `${site.url}${site.image.path}`,
        author: {
          "@type": "Person",
          name: site.name,
          url: site.url,
        },
        about: project.technologies,
      },
      {
        "@type": "BreadcrumbList",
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
            name: "Selected work",
            item: `${site.url}/#work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: `${site.url}/work/${project.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <CaseStudyView project={project} caseStudy={caseStudy} />
    </>
  );
}

