export type ProjectCategory = "commerce" | "product" | "data";

export interface Project {
  slug: string;
  name: string;
  shortName: string;
  category: ProjectCategory;
  categoryLabel: string;
  role: string;
  relationship: string;
  dateLabel: string;
  summary: string;
  contributionSummary: string;
  technologies: string[];
  liveUrl?: string;
  repositoryUrl?: string;
  desktopPreview?: string;
  mobilePreview?: string;
  previewTone: "cobalt" | "lime" | "navy";
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  location?: string;
  startDate: string;
  endDate?: string;
  endDateLabel?: string;
  type: "employment" | "contributor" | "project";
  description: string[];
  highlight?: string;
}

export const services = [
  {
    id: "automation",
    number: "01",
    title: "Business Automation & Integrations",
    description:
      "Connect the tools you already use and remove repetitive handoffs, duplicate entry, and avoidable follow-up work.",
    detail:
      "I map the workflow first, then build the right integration or automation around how your team actually operates.",
  },
  {
    id: "applications",
    number: "02",
    title: "Custom Business Applications",
    description:
      "Replace spreadsheet workarounds and inflexible software with focused tools built around your process.",
    detail:
      "From internal portals to customer-facing products, I take useful software from requirements through deployment.",
  },
  {
    id: "data",
    number: "03",
    title: "Data Engineering & Business Intelligence",
    description:
      "Turn scattered operational data into reliable pipelines, reporting, and information teams can act on.",
    detail:
      "I help organize data sources, automate transformations, improve reporting, and make the underlying flow easier to maintain.",
  },
  {
    id: "ai",
    number: "04",
    title: "Practical AI Implementation",
    description:
      "Apply AI where it can genuinely reduce effort, improve service, or unlock a useful new product capability.",
    detail:
      "The focus stays on a clear business use case, dependable integrations, and safeguards around the real workflow.",
  },
] as const;

export const projects: Project[] = [
  {
    slug: "dontbonk",
    name: "DontBonk",
    shortName: "DontBonk",
    category: "commerce",
    categoryLabel: "Commerce & integrations",
    role: "Technical Advisor / Web Developer",
    relationship: "Part-time contributor",
    dateLabel: "January 2026 to present",
    summary:
      "A production commerce platform for an endurance sports nutrition startup, built to support a growing brand and product launches.",
    contributionSummary:
      "I designed and deployed the marketing site, configured hosting and domains, and continued development of the headless Shopify storefront and integrations.",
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
  },
  {
    slug: "buildwithdave",
    name: "BuildwithDave",
    shortName: "Dave",
    category: "product",
    categoryLabel: "Full-stack product & AI",
    role: "Full Stack Developer",
    relationship: "Project contributor",
    dateLabel: "December 2025 to June 2026",
    summary:
      "AI-enabled software for contractor estimates, invoices, and jobs, built by a small early-stage product team.",
    contributionSummary:
      "I contributed across the React and TypeScript frontend and Go backend, shipping production features with the team.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Go",
      "PostgreSQL",
      "AWS Bedrock",
    ],
    liveUrl: "https://www.buildwithdave.com/",
    desktopPreview: "/projects/buildwithdave-desktop.png",
    previewTone: "lime",
  },
  {
    slug: "8twelve-mortgage",
    name: "8Twelve Mortgage",
    shortName: "8Twelve",
    category: "data",
    categoryLabel: "Data engineering & cloud",
    role: "Software Developer",
    relationship: "Full-time employment",
    dateLabel: "May 2023 to November 2025",
    summary:
      "Cloud data pipelines and reporting systems supporting analytics, partner lead ingestion, and mortgage renewal workflows.",
    contributionSummary:
      "I built ETL and ingestion pipelines, led the reporting move to QuickSight, and automated renewal notifications for deal agents.",
    technologies: [
      "AWS Glue",
      "SQL",
      "AWS QuickSight",
      "AWS Lambda",
      "AWS CDK",
    ],
    previewTone: "navy",
  },
];

export const experience: ExperienceItem[] = [
  {
    id: "talos-technologies",
    title: "Database Analyst",
    organization: "Talos Technologies (True Training)",
    location: "Victoria, BC",
    startDate: "2026-06",
    endDate: "2026-11",
    type: "employment",
    description: [
      "Built an Azure-hosted React and Vite trainer portal, owning solution architecture, requirements gathering, infrastructure, deployment, and ongoing enhancements informed by user feedback.",
      "Designed integrations and automated applications to replace manual processes and support trainers and staff across internal workflows.",
    ],
  },
  {
    id: "dontbonk",
    title: "Technical Advisor / Web Developer (Part-time)",
    organization: "DontBonk.ca",
    startDate: "2026-01",
    type: "contributor",
    endDateLabel: "Present",
    description: [
      "Designed and deployed a production marketing website for an endurance sports nutrition startup, managing hosting and domain configuration.",
      "Continued development of a headless Shopify storefront to support product launches, online sales, and order fulfillment.",
    ],
  },
  {
    id: "buildwithdave",
    title: "Full Stack Developer (Part-time)",
    organization: "BuildwithDave",
    location: "Victoria, BC",
    startDate: "2025-12",
    endDate: "2026-06",
    type: "contributor",
    description: [
      "Contributed as part of a three-person early-stage team, working across the stack to bring the product to market.",
      "Owned and shipped production features across a React and TypeScript frontend and Go backend.",
    ],
  },
  {
    id: "8twelve-mortgage",
    title: "Software Developer",
    organization: "8Twelve Mortgage Corp.",
    location: "Toronto, ON",
    startDate: "2023-05",
    endDate: "2025-11",
    type: "employment",
    description: [
      "Designed and maintained AWS Glue ETL pipelines transforming large PostgreSQL datasets for analytics, dashboards, and regulatory reporting.",
      "Developed partner lead ingestion integrations and migrated legacy pipelines, improving throughput and strengthening the INFIN8 CRM data.",
      "Led the reporting migration from Power BI to AWS QuickSight.",
      "Built automated mortgage renewal notifications for deal agents.",
    ],
    highlight:
      "The reporting migration reduced infrastructure costs by $2,500 per month, and the renewal automation contributed to a 50% year-over-year increase in renewal leads.",
  },
  {
    id: "trellis",
    title: "Software Developer (Intern)",
    organization: "Trellis Corp.",
    location: "Kanata, ON",
    startDate: "2022-05",
    endDate: "2022-11",
    type: "employment",
    description: [
      "Used Django REST Framework to build a data collection and analysis tool for a new revenue stream.",
      "Developed Python unit tests for a new ecommerce channel integration.",
    ],
  },
  {
    id: "napoleon",
    title: "Software Developer (Intern)",
    organization: "Napoleon",
    location: "Barrie, ON",
    startDate: "2021-05",
    endDate: "2021-08",
    type: "employment",
    description: [
      "Supported a large-scale ERP and data migration with mapping tables, data loading, and product barcode generation.",
      "Applied SQL skills to help keep the migration data organized and ready for use.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Computer Science",
  institution: "University of Victoria",
  location: "Victoria, BC",
  start: "2019",
  end: "2024",
  coursework: [
    "Music Information Retrieval",
    "Data Mining",
    "Intro to Artificial Intelligence",
    "Computer Architecture",
    "Digital Logic",
    "Operating Systems",
    "Computer Communications & Networks",
  ],
} as const;

export const certification = {
  id: "aws-saa",
  name: "AWS Certified Solutions Architect - Associate (SAA-C03)",
  issuer: "Amazon Web Services",
  issued: "February 2026",
  verificationUrl:
    "https://www.credly.com/badges/531e91de-9036-4d21-a258-7ca1e1daa68a",
  badgePath: "/aws-solutions-architect-associate.png",
} as const;

export const skillGroups = [
  {
    name: "Frontend & product",
    summary: "Accessible, responsive web products and internal tools.",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Vite", "HTML & CSS"],
  },
  {
    name: "Backend & APIs",
    summary: "Application services, integrations, and maintainable APIs.",
    skills: ["Go", "Python", "Django REST Framework", "REST APIs", "OAuth", "Shopify Storefront API"],
  },
  {
    name: "Cloud & infrastructure",
    summary: "Deployment, infrastructure, and managed cloud services.",
    skills: ["AWS", "AWS Lambda", "AWS CDK", "AWS S3", "Azure", "Vercel"],
  },
  {
    name: "Data & analytics",
    summary: "Reliable data movement, storage, and reporting.",
    skills: ["SQL", "PostgreSQL", "Microsoft SQL Server", "AWS Glue", "AWS QuickSight", "MongoDB"],
  },
  {
    name: "Automation & AI",
    summary: "Practical workflow improvements and product integrations.",
    skills: ["AWS Bedrock", "PostHog", "ETL pipelines", "Integrations", "Workflow automation"],
  },
  {
    name: "Engineering practice",
    summary: "A dependable foundation for collaborative delivery.",
    skills: ["Git", "Testing", "Requirements gathering", "Code reviews", "Technical documentation"],
  },
] as const;

export const projectFilters = [
  { id: "all", label: "All work" },
  { id: "commerce", label: "Commerce" },
  { id: "product", label: "Products & AI" },
  { id: "data", label: "Data & cloud" },
] as const;

