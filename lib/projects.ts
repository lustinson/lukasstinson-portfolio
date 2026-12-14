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
  outcomes: string[];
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
    headline: "A live ecommerce experience, built to keep improving.",
    summary:
      "Built a custom ecommerce experience for a Canadian endurance nutrition brand, connecting its online store, checkout and marketing tools.",
    contributionSummary:
      "With the production launch complete, DontBonk has one connected experience from product discovery to checkout and a supported foundation for ongoing improvements.",
    highlights: [
      {
        title: "Production launch",
        description: "The custom website and connected storefront are live.",
      },
      {
        title: "Connected checkout",
        description: "Product discovery, cart and Shopify checkout work together.",
      },
      {
        title: "Ongoing improvements",
        description: "New features and integrations continue to be added as requested.",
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
        "How Lukas Stinson launched and continues to improve a custom ecommerce experience for DontBonk, from the online store to checkout and analytics.",
      lead:
        "DontBonk needed a custom ecommerce system that felt like its brand and handled real online sales. I completed the initial production launch and continue to maintain the site and add requested improvements.",
      background:
        "DontBonk is an endurance sports nutrition brand built around a simple product promise: familiar, high-carbohydrate fuel for athletes who want to avoid bonking.",
      problem:
        "The business needed one dependable place to explain the product, present the brand, sell online and connect the checkout and marketing tools used behind the scenes.",
      objectives: [
        "Launch a polished, responsive website and online shopping experience.",
        "Connect product information and cart activity to Shopify checkout and fulfillment.",
        "Keep hosting, domains, marketing tools, and analytics working as one system.",
        "Maintain the live site and add useful features without rebuilding the experience.",
      ],
      contributions: [
        "Built and deployed the custom production website and completed the initial ecommerce launch.",
        "Connected the Next.js frontend to Shopify product data, cart functionality, and checkout through the Storefront API.",
        "Managed production hosting and domain configuration and connected marketing analytics through PostHog.",
        "Continue to make improvements and add functionality as requested while maintaining the live experience.",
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
        "Responsive product storytelling and a brand-specific frontend.",
        "A live product and cart experience backed by Shopify.",
        "Checkout handoff through Shopify's commerce infrastructure.",
        "Production analytics and event instrumentation through PostHog.",
        "Ongoing releases for requested improvements and additional functionality.",
      ],
      decisions: [
        "Keep the brand experience separate from Shopify's theme layer.",
        "Keep product, payment, and fulfillment responsibilities with Shopify's established commerce platform.",
        "Treat hosting, domains, analytics, and storefront behavior as one production system.",
        "Release improvements incrementally now that the initial production launch is complete.",
      ],
      outcomes: [
        "The production ecommerce experience is live.",
        "Visitors can move from brand and product information into a Shopify-backed cart and checkout.",
        "PostHog analytics is connected to the live product experience.",
        "The site has a maintained foundation for further features and integrations.",
      ],
    },
  },
  {
    slug: "dave",
    name: "BuildwithDave",
    category: "product",
    categoryLabel: "Small-business operations",
    role: "Part-time Full Stack Developer",
    dateLabel: "Dec 2025 to Jun 2026",
    headline: "Practical product improvements for independent contractors.",
    summary:
      "Contributed full-stack development to a business management platform designed to help independent contractors manage projects, clients and everyday operations.",
    contributionSummary:
      "I contributed focused features and integrations to an existing platform while the core team retained ownership of the product, priorities and wider technical direction.",
    highlights: [
      {
        title: "Custom weekly calendar",
        description: "Built a purpose-designed events view for contractor work.",
      },
      {
        title: "Connected workflows",
        description: "Supported estimating, voice input and product integrations.",
      },
      {
        title: "Public-site support",
        description: "Made substantial marketing website and SEO improvements.",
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
        "How Lukas Stinson contributed full-stack development to BuildwithDave, helping independent contractors manage projects, clients, and daily work.",
      lead:
        "BuildwithDave is a business management platform for independent contractors. I contributed part-time alongside the core team, building features across the product, backend and marketing site.",
      background:
        "Dave is software for contractors that need a simpler way to build estimates, manage jobs, send invoices, organize events, and follow up on work.",
      problem:
        "The core team was bringing an established product to market and needed additional development capacity without slowing product ownership or changing the wider technical direction.",
      objectives: [
        "Learn the existing product and development environment quickly.",
        "Add useful features without rebuilding or fragmenting the platform.",
        "Support contractor workflows with a purpose-built calendar and connected tools.",
        "Improve the public marketing site and its search visibility.",
      ],
      contributions: [
        "Worked as a part-time contributor alongside the core team and CTO from December 2025 to June 2026.",
        "Designed and built a custom weekly calendar and events experience across the React and TypeScript frontend and Go backend.",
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
        "A custom weekly calendar and events system built for contractor work.",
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
      outcomes: [
        "The product gained a custom weekly calendar designed for contractor scheduling.",
        "AI assistance and speech-to-text were connected to specific steps in existing product workflows.",
        "The marketing website received substantial implementation and SEO work.",
      ],
    },
  },
  {
    slug: "8twelve-mortgage",
    name: "8Twelve Mortgage",
    category: "data",
    categoryLabel: "Reporting and operations",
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
        "How Lukas Stinson automated reporting and data workflows for 8Twelve Mortgage with AWS pipelines, integrations, and renewal notifications.",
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
      outcomes: [
        "Reporting moved from Power BI to AWS QuickSight.",
        "The reporting migration reduced infrastructure costs by $2,500 per month.",
        "Renewal automation contributed to a 50% year-over-year increase in renewal leads.",
        "Partner lead ingestion and large-scale reporting workflows were automated for repeatable use.",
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
