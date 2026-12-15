export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  location?: string;
  startDate: string;
  endDate?: string;
  endDateLabel?: string;
  type: "employment" | "contributor" | "consulting";
  homepageOrder?: number;
  description: string[];
  highlight?: string;
}

export const services = [
  {
    id: "automation",
    title: "Business automation",
    description:
      "Connect the tools you already use so information moves on its own and your team has fewer repetitive tasks to chase.",
    detail:
      "I map the workflow first, then build the right integration or automation around how your team actually operates.",
  },
  {
    id: "data",
    title: "Data and analytics",
    description:
      "Bring scattered information together so reporting is easier to trust and no one has to rebuild the same numbers by hand.",
    detail:
      "I organize data sources, automate the flow, and leave your team with reporting they can understand and maintain.",
  },
  {
    id: "applications",
    title: "Custom software",
    description:
      "Replace spreadsheet workarounds and disconnected software with one dependable tool shaped around how your business runs.",
    detail:
      "From internal portals to customer-facing products, I turn the real operational need into a useful, maintainable system.",
  },
  {
    id: "ai",
    title: "Practical AI",
    description:
      "Use AI for a specific, worthwhile task that reduces effort without adding another complicated tool to manage.",
    detail:
      "The focus stays on a clear business use case, dependable integrations, and sensible safeguards around the real workflow.",
  },
] as const;

export const ongoingSupport = {
  id: "support",
  title: "Ongoing support",
  heading: "Ongoing support. Less to worry about.",
  description:
    "Technology shouldn't become another thing you have to manage. I offer ongoing support to help keep your systems running smoothly, resolve issues and make small improvements as your business evolves.",
  inclusions: [
    {
      title: "System health checks",
      description:
        "Periodic, proactive checks of the applications, integrations and automations we agree should be monitored.",
    },
    {
      title: "Issue investigation",
      description:
        "Help identifying what went wrong and working toward a practical fix when something stops working.",
    },
    {
      title: "Small improvements",
      description:
        "Minor adjustments to existing workflows, integrations and configurations as your needs change.",
    },
    {
      title: "Usage and cost monitoring",
      description:
        "Review relevant hosting, software usage and recurring service costs so surprises are easier to spot.",
    },
    {
      title: "Ongoing guidance",
      description:
        "A consistent point of contact with context on how your systems were built, for practical questions and decisions.",
    },
  ],
  scope:
    "Monthly support is optional and intended for existing systems and projects I have already delivered. The systems covered and scope of work are agreed in advance. Major features, substantial development and new projects are scoped and quoted separately. Hosting, software and other third-party costs are not included.",
  exclusions:
    "This is not unlimited development, 24/7 emergency support, computer repair, hardware support or managed network services.",
  cta: "Looking for ongoing support? Let's talk.",
} as const;

export const experience: ExperienceItem[] = [
  {
    id: "talos-technologies",
    title: "Database Analyst",
    organization: "Talos Technologies (True Training)",
    location: "Victoria, BC",
    startDate: "2026-06",
    endDate: "2026-11",
    type: "employment",
    homepageOrder: 1,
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
    type: "consulting",
    homepageOrder: 0,
    endDateLabel: "Present",
    description: [
      "Completed the initial production launch of a custom Next.js ecommerce site, including hosting, domain setup, Shopify Storefront API integration, and checkout.",
      "Continue to maintain the live site, PostHog analytics, and integrations, adding improvements and functionality as requested.",
    ],
  },
  {
    id: "dave",
    title: "Full Stack Developer (Part-time)",
    organization: "BuildwithDave",
    location: "Victoria, BC",
    startDate: "2025-12",
    endDate: "2026-06",
    type: "contributor",
    homepageOrder: 2,
    description: [
      "Contributed part-time alongside the core team and CTO on product features, integrations, and the marketing website.",
      "Built a custom weekly calendar across the React and TypeScript frontend and Go backend, assisted with the AI estimate builder, integrated speech-to-text, and improved SEO.",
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
    homepageOrder: 3,
    description: [
      "Built and maintained AWS Glue pipelines, PostgreSQL transformations, and partner lead integrations for analytics and reporting.",
      "Led the reporting migration from Power BI to AWS QuickSight and automated mortgage renewal notifications for deal agents.",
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

export const featuredExperience = experience
  .filter(
    (item): item is ExperienceItem & { homepageOrder: number } =>
      item.homepageOrder !== undefined,
  )
  .sort((a, b) => a.homepageOrder - b.homepageOrder);

export const earlierExperience = experience.filter(
  (item) => item.homepageOrder === undefined,
);

export const education = {
  degree: "Bachelor of Computer Science",
  institution: "University of Victoria",
  location: "Victoria, BC",
  start: "2019",
  end: "2024",
  coursework: [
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

