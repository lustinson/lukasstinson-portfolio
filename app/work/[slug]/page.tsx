// SEO: See docs/seo.md; update it if this file's functionality changes.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/case-study-view";
import { getProject, projects } from "@/lib/projects";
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
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const canonicalPath = `/work/${project.slug}`;
  const image = project.desktopPreview ?? site.image.path;
  const usesBrandImage = !project.desktopPreview;

  return {
    title: `${project.name} Case Study`,
    description: project.caseStudy.description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "article",
      locale: "en_CA",
      url: canonicalPath,
      title: `${project.name} Case Study | Lukas Stinson`,
      description: project.caseStudy.description,
      siteName: site.name,
      images: [
        {
          url: image,
          alt: usesBrandImage
            ? site.image.alt
            : `${project.name} website preview`,
          ...(usesBrandImage
            ? {
                type: site.image.type,
                width: site.image.width,
                height: site.image.height,
              }
            : {}),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} Case Study | Lukas Stinson`,
      description: project.caseStudy.description,
      images: [image],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: `${project.name} Case Study`,
        description: project.caseStudy.description,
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
      <CaseStudyView project={project} />
    </>
  );
}

