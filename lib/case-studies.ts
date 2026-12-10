export interface CaseStudyArchitecture {
  label: string;
  title: string;
  description: string;
}

export interface CaseStudy {
  slug: string;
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
  learnings: string;
  confidentialityNote?: string;
}

export const caseStudies: Record<string, CaseStudy> = {
  dontbonk: {
    slug: "dontbonk",
    description:
      "Case study of DontBonk, an endurance nutrition ecommerce site and developing headless Shopify experience with Next.js, TypeScript, and PostHog.",
    lead:
      "A production web and commerce foundation for an endurance nutrition startup, with the product story and shopping experience designed as one connected surface.",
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
    outcomes: [
      "The production marketing website is live with configured hosting and domain delivery.",
      "The public site supports product education, brand storytelling, and clear shop navigation.",
      "Headless Shopify and launch-commerce work continues as part of the active contributor role.",
    ],
    learnings:
      "A commerce launch is strongest when brand storytelling, the product data source, checkout, analytics, and deployment are planned as one system rather than isolated tasks.",
  },
  buildwithdave: {
    slug: "buildwithdave",
    description:
      "Case study of Lukas Stinson's contributor work on BuildwithDave, a full-stack AI product for contractor estimates, invoices, and jobs.",
    lead:
      "A full-stack product contribution across the web application and backend of an early-stage tool for running contractor work more efficiently.",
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
    outcomes: [
      "Production features were shipped across the frontend and backend.",
      "The contributor period concluded in June 2026 after helping the three-person team move the product forward.",
    ],
    learnings:
      "In an early-stage product, cross-stack ownership is most useful when it shortens the distance between a user requirement and a dependable production change.",
  },
  "8twelve-mortgage": {
    slug: "8twelve-mortgage",
    description:
      "Case study of Lukas Stinson's AWS data engineering, ETL, reporting migration, and automation work at 8Twelve Mortgage.",
    lead:
      "Cloud data and reporting systems built to make large operational datasets more useful while reducing manual reporting and renewal work.",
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
      "The reporting migration from Power BI to AWS QuickSight cut infrastructure costs by $2,500 per month.",
      "The automated renewal notification system contributed to a 50% increase in renewal leads year over year.",
      "Partner lead ingestion and legacy pipeline migration strengthened data accuracy in the INFIN8 CRM.",
    ],
    learnings:
      "Reliable business reporting depends on the ingestion and transformation path as much as the dashboard, so the platform, workflow, and data contracts need to be considered together.",
    confidentialityNote:
      "Architecture is intentionally described at a system level. Private schemas, customer data, credentials, and proprietary workflows are excluded.",
  },
};

export const getCaseStudy = (slug: string) => caseStudies[slug];

