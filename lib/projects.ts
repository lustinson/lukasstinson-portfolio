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
    headline: "Bringing business operations together.",
    summary:
      "A practical platform that helps small businesses manage projects, automate everyday workflows and use AI where it genuinely saves time.",
    contributionSummary:
      "I helped bring a contractor-focused product to market, connecting estimates, jobs, invoices and follow-up in one experience.",
    highlights: [
      {
        title: "One workflow",
        description: "Keep estimates, jobs, invoices and follow-up connected.",
      },
      {
        title: "Less repetitive work",
        description: "Turn common operational steps into repeatable workflows.",
      },
      {
        title: "Useful AI",
        description: "Apply AI inside the task instead of adding another tool.",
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
        "How Lukas Stinson helped Dave simplify contractor operations by connecting project workflows, business automation and practical AI.",
      lead:
        "A practical business platform that brings estimates, jobs, invoices and follow-up together, with automation and AI used where they make the day-to-day work easier.",
      background:
        "Dave positions itself as software for contractors that need a simpler way to build estimates, manage jobs, send invoices, and follow up on work.",
      problem:
        "A small product team needed to move quickly from an early-stage idea toward a dependable production application, adding capabilities across the customer interface and backend without creating disconnected product layers.",
      objectives: [
        "Ship production features that supported the product's route to market.",
        "Connect a responsive Next.js and TypeScript experience to a Go backend.",
        "Use structured application data in PostgreSQL.",
        "Support AI-assisted business workflows where they made the user task clearer or faster.",
      ],
      contributions: [
        "Worked as part of a three-person early-stage team from December 2025 to June 2026.",
        "Owned and shipped production features across the React and TypeScript frontend and Go backend.",
        "Contributed to SEO and discoverability work around the public web experience.",
      ],
      architecture: [
        {
          label: "Frontend",
          title: "Next.js and TypeScript",
          description:
            "The customer-facing application and public experience use a modern React-based stack with typed application code.",
        },
        {
          label: "Application services",
          title: "Go backend",
          description:
            "Backend services support product workflows and expose the capabilities needed by the frontend.",
        },
        {
          label: "Data layer",
          title: "PostgreSQL",
          description:
            "Relational persistence supports the structured records behind contractor work and product operations.",
        },
        {
          label: "AI integration",
          title: "AWS Bedrock",
          description:
            "AI capabilities are integrated around clear business workflows rather than presented as a disconnected demonstration.",
        },
      ],
      features: [
        "Contractor estimate, invoice, job, and follow-up product workflows.",
        "A typed React and Next.js user experience.",
        "Backend services implemented in Go.",
        "PostgreSQL-backed application data.",
        "AI-assisted product capabilities where supported by the product architecture.",
      ],
      decisions: [
        "Use a shared TypeScript frontend stack for maintainability across product and marketing surfaces.",
        "Keep backend responsibilities in Go rather than overloading client-side code.",
        "Use relational data where structured records and relationships matter.",
        "Frame AI around a contractor workflow instead of adding technology for its own sake.",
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
