// SEO: See docs/seo.md; update it if this file's functionality changes.
export type ProjectCategory = "commerce" | "product" | "data";

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface CaseStudyArchitecture {
  label: string;
  title: string;
  description: string;
}

export interface ProjectCaseStudy {
  description: string;
  lead: string;
  background: string;
  problem: string;
  objectives: string[];
  contributions: string[];
  architecture: CaseStudyArchitecture[];
  features: string[];
  decisions: string[];
  confidentialityNote?: string;
}

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  role: string;
  dateLabel: string;
  headline: string;
  summary: string;
  contributionSummary: string;
  highlights: ProjectHighlight[];
  technologies: string[];
  liveUrl?: string;
  repositoryUrl?: string;
  desktopPreview?: string;
  desktopPreviewAspect?: "16/9" | "16/10";
  mobilePreview?: string;
  previewTone: "cobalt" | "lime" | "navy";
  caseStudy: ProjectCaseStudy;
}

export const projects: Project[] = [
  {
    slug: "dontbonk",
    name: "DontBonk",
    category: "commerce",
    categoryLabel: "Connected online store",
    role: "Technical Advisor / Web Developer",
    dateLabel: "Jan 2026 to present",
    headline: "A connected online store, from first visit to checkout.",
    summary:
      "I built a custom ecommerce experience for a Canadian endurance nutrition brand, connecting its website, online store, checkout and marketing tools.",
    contributionSummary:
      "One connected foundation gives the team a polished brand experience, a dependable path to purchase and room to grow without rebuilding the entire storefront.",
    highlights: [
      {
        title: "Clear shopping journey",
        description: "Brand, product education and purchasing work together.",
      },
      {
        title: "Connected commerce",
        description: "The storefront and checkout share dependable product data.",
      },
      {
        title: "Built for the next launch",
        description: "The custom experience can evolve as the product range grows.",
      },
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Shopify Storefront API",
      "PostHog",
      "Ecommerce integrations",
    ],
    liveUrl: "https://www.dontbonk.ca/",
    desktopPreview: "/projects/dontbonk-desktop.png",
    mobilePreview: "/projects/dontbonk-mobile.png",
    previewTone: "cobalt",
    caseStudy: {
      description:
        "How Lukas Stinson built a connected ecommerce experience for DontBonk, from brand storytelling and marketing to the online store and checkout.",
      lead:
        "A custom ecommerce experience for a Canadian endurance nutrition brand, with the website, online store, checkout and marketing tools designed as one connected system.",
      background:
        "DontBonk is an endurance sports nutrition brand built around a simple product promise: familiar, high-carbohydrate fuel for athletes who want to avoid bonking.",
      problem:
        "The business needed a credible production presence that could explain the product, support a growing launch, and evolve into a flexible online sales experience without turning the brand site into a rigid theme-dependent storefront.",
      objectives: [
        "Launch and maintain a polished, responsive marketing website.",
        "Configure dependable hosting and domain delivery for the production site.",
        "Create a headless Shopify path for product launches, online sales, and fulfillment.",
        "Keep the checkout experience, product information, and analytics connected.",
      ],
      contributions: [
        "Designed and deployed the production marketing website.",
        "Managed hosting and domain configuration.",
        "Continued work on the headless Shopify storefront and launch functionality.",
        "Integrated the frontend approach around Next.js, TypeScript, the Storefront API, and PostHog analytics.",
      ],
      architecture: [
        {
          label: "Experience layer",
          title: "Next.js and TypeScript",
          description:
            "The public brand and product experience remains in a flexible application rather than a constrained storefront theme.",
        },
        {
          label: "Commerce layer",
          title: "Shopify Storefront API",
          description:
            "Shopify is the source for commerce operations while the frontend can shape product discovery and the presentation layer.",
        },
        {
          label: "Checkout & fulfillment",
          title: "Shopify-hosted commerce flow",
          description:
            "The headless experience connects customers to Shopify for established checkout, payment, and fulfillment handling.",
        },
        {
          label: "Measurement",
          title: "PostHog",
          description:
            "Product analytics are positioned around meaningful user journeys so the team can evaluate the site as it grows.",
        },
      ],
      features: [
        "Responsive product storytelling and prominent shop navigation.",
        "A brand-specific frontend rather than a stock ecommerce template.",
        "A developing product and cart experience backed by Shopify.",
        "Checkout handoff through Shopify's commerce infrastructure.",
        "Production analytics and event instrumentation through PostHog.",
      ],
      decisions: [
        "Keep the brand experience separate from Shopify's theme layer.",
        "Keep product, payment, and fulfillment responsibilities with a mature commerce platform.",
        "Treat hosting, domains, analytics, and storefront behavior as one production system.",
        "Preserve a clear path from marketing content to shopping without disrupting the brand.",
      ],
    },
  },
  {
    slug: "dave",
    name: "Dave",
    category: "product",
    categoryLabel: "Small-business operations",
    role: "Part-time Full Stack Developer",
    dateLabel: "Dec 2025 to Jun 2026",
    headline: "Adding features and integrations to contractor software.",
    summary:
      "After approaching Dave's co-founders at a networking event, we grabbed coffee, connected quickly, and I started helping with their product while learning the codebase and team environment.",
    contributionSummary:
      "I supported fast-paced full-stack development with the CTO while building startup experience and helping the team keep momentum as they brought the product to market.",
    highlights: [
      {
        title: "Custom weekly calendar",
        description: "Created a purpose-built events view appreciated by users.",
      },
      {
        title: "AI-assisted estimating",
        description: "Supported the estimate builder with practical AI workflows.",
      },
      {
        title: "Connected experience",
        description: "Added integrations and optimized the marketing site's SEO.",
      },
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Go",
      "PostgreSQL",
      "AWS Bedrock",
    ],
    liveUrl: "https://www.buildwithdave.com/",
    desktopPreview: "/projects/dave-desktop.png",
    desktopPreviewAspect: "16/9",
    previewTone: "lime",
    caseStudy: {
      description:
        "How Lukas Stinson supported Dave's fast-paced product development, gained full-stack startup experience, and shipped substantial features and integrations.",
      lead:
        "After approaching Dave's co-founders at a networking event, I grabbed coffee with them, hit it off, and began helping with the product while getting up to speed in their environment. The role became a valuable opportunity to gain full-stack development experience in a startup.",
      background:
        "Dave is software for contractors that need a simpler way to build estimates, manage jobs, send invoices, organize events, and follow up on work.",
      problem:
        "The CTO and co-founders were focused on bringing the product to market and needed an extra set of hands to maintain development momentum across an expanding application.",
      objectives: [
        "Support the CTO with fast-paced product development while the team focused on bringing Dave to market.",
        "Get familiar with the existing codebase and development environment quickly.",
        "Contribute useful product features and integrations where the team needed extra capacity.",
        "Gain practical full-stack development experience in a startup environment.",
      ],
      contributions: [
        "Joined the established product team and worked alongside the co-founders, with mentoring from the CTO.",
        "Designed and built a completely custom weekly calendar and events experience across the React and TypeScript frontend and Go backend, which users appreciated.",
        "Assisted with the AI estimate builder and its integration into the contractor workflow.",
        "Implemented a speech-to-text integration for the product.",
        "Worked extensively on the marketing website and optimized its SEO.",
      ],
      architecture: [
        {
          label: "Frontend",
          title: "Next.js and TypeScript",
          description:
            "Product and public-facing work used a typed React foundation, including the custom weekly calendar and events interface.",
        },
        {
          label: "Application services",
          title: "Go backend",
          description:
            "Backend services supported new product workflows and the integrations required by the expanding feature set.",
        },
        {
          label: "Product integrations",
          title: "AI and speech-to-text",
          description:
            "External capabilities were connected to specific product tasks, including estimate building and voice input.",
        },
        {
          label: "Marketing",
          title: "SEO and discoverability",
          description:
            "The public marketing website received substantial SEO work focused on stronger search visibility.",
        },
      ],
      features: [
        "A custom weekly calendar and events system built for contractor work and appreciated by users.",
        "AI assistance built into the estimate workflow.",
        "Speech-to-text integrated into the product experience.",
        "Typed React and Next.js interfaces connected to Go services.",
        "Marketing website SEO improvements.",
      ],
      decisions: [
        "Extend the existing application stack instead of rebuilding the product around new features.",
        "Build the weekly calendar around contractor workflows rather than adapting a stock calendar component.",
        "Integrate AI directly into estimate creation rather than adding a separate tool.",
        "Treat the marketing website and SEO work as part of the product's broader reach.",
      ],
    },
  },
  {
    slug: "8twelve-mortgage",
    name: "8Twelve Mortgage",
    category: "data",
    categoryLabel: "Data & automated reporting",
    role: "Software Developer",
    dateLabel: "May 2023 to Nov 2025",
    headline: "Making business data easier to use.",
    summary:
      "Automated data pipelines and reporting systems brought information together and reduced manual reporting and follow-up work.",
    contributionSummary:
      "I connected operational data, automated the repeatable steps and gave the business a clearer path from source information to useful reporting.",
    highlights: [
      {
        title: "Controlled reporting",
        description: "Automated data preparation replaced repeatable manual work.",
      },
      {
        title: "Cleaner visibility",
        description: "Operational information was prepared for trusted reporting.",
      },
      {
        title: "Less manual follow-up",
        description: "Renewal activity could reach agents automatically.",
      },
    ],
    technologies: [
      "AWS Glue",
      "PostgreSQL",
      "AWS QuickSight",
      "AWS Lambda",
      "AWS CDK",
    ],
    desktopPreview: "/projects/8twelve-mortgage-desktop.png",
    desktopPreviewAspect: "16/9",
    previewTone: "navy",
    caseStudy: {
      description:
        "How Lukas Stinson helped 8Twelve Mortgage bring operational data together and reduce manual reporting and renewal follow-up work.",
      lead:
        "Automated data pipelines and reporting systems that turned scattered operational information into something the business could use with less manual work.",
      background:
        "8Twelve Mortgage relied on operational data for analytics, partner lead workflows, dashboards, reporting, and mortgage renewal activity.",
      problem:
        "The business needed repeatable data movement and transformation, stronger partner ingestion, a more cost-effective reporting platform, and automated notifications that could support day-to-day operations without manual upkeep.",
      objectives: [
        "Transform large PostgreSQL datasets for analytics and reporting.",
        "Improve and migrate partner lead ingestion workflows.",
        "Move reporting from Power BI to AWS QuickSight.",
        "Automate mortgage renewal notifications for deal agents.",
        "Keep the implementation maintainable with infrastructure and code review practices.",
      ],
      contributions: [
        "Designed and maintained AWS Glue ETL pipelines for PostgreSQL data.",
        "Developed partner lead ingestion integrations and migrated legacy pipelines.",
        "Led the reporting migration from Power BI to AWS QuickSight.",
        "Built automated renewal notification workflows with AWS services.",
        "Collaborated on requirements, data validation, documentation, and code reviews.",
      ],
      architecture: [
        {
          label: "Source data",
          title: "Operational PostgreSQL",
          description:
            "Operational records formed the source material for analytics, reporting, and business workflows.",
        },
        {
          label: "Transformation",
          title: "AWS Glue and SQL",
          description:
            "ETL jobs cleaned, normalized, and transformed large datasets into reporting-ready structures.",
        },
        {
          label: "Automation",
          title: "AWS Lambda and AWS CDK",
          description:
            "Serverless workflows and infrastructure as code supported repeatable automation around business events.",
        },
        {
          label: "Reporting",
          title: "AWS QuickSight",
          description:
            "Migrated reporting provided a cloud-native destination for dashboards and business insight.",
        },
      ],
      features: [
        "Repeatable AWS Glue transformations for analytics and regulatory reporting.",
        "Partner lead ingestion and legacy pipeline migration.",
        "QuickSight reporting delivered on an AWS-aligned platform.",
        "Automated mortgage renewal notifications for deal agents.",
        "Infrastructure, workflow, and data-quality practices documented through team collaboration.",
      ],
      decisions: [
        "Use managed AWS services for data movement and scheduled transformation.",
        "Validate and normalize data before it reached reporting consumers.",
        "Represent repeatable infrastructure through AWS CDK where appropriate.",
        "Automate a specific operational notification instead of adding another manual report.",
      ],
      confidentialityNote:
        "Architecture is intentionally described at a system level. Private schemas, customer data, credentials, and proprietary workflows are excluded.",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const projectIndex = projects.findIndex((project) => project.slug === slug);

  return projects[(projectIndex + 1) % projects.length];
}
