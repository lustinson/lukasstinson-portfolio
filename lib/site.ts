// SEO: See docs/seo.md; update it if this file's functionality changes.
export const site = {
  name: "Lukas Stinson",
  title: "Lukas Stinson | Practical Software for Small Businesses",
  description:
    "Lukas Stinson helps small businesses build, connect, and maintain practical software systems that reduce admin work and simplify daily operations.",
  url: "https://lukasstinson.com",
  email: "stinser01@gmail.com",
  linkedIn: "https://www.linkedin.com/in/lukasstinson422/",
  gitHub: "https://github.com/lustinson",
  location: {
    locality: "Victoria",
    region: "BC",
    country: "CA",
  },
  portrait: {
    path: "/intro-headshot.jpeg",
    width: 1536,
    height: 2048,
    alt: "Lukas Stinson in the mountains in British Columbia",
  },
  image: {
    path: "/opengraph-image",
    alt: "Lukas Stinson, software and automation consultant in Victoria, BC",
    type: "image/png",
    width: 1200,
    height: 630,
    positioning: "Software & Automation Consulting",
    headline: [
      "Fewer things to",
      "worry about.",
      "More room to run",
      "your business.",
    ],
  },
} as const;

export const homepageSeo = {
  title: "Software & Automation Consultant in Victoria, BC | Lukas Stinson",
  description:
    "Helping Victoria small businesses simplify operations with practical software, workflow automation, integrations and technology consulting. Let's talk.",
} as const;

export const siteKeywords = [
  "Lukas Stinson",
  "Victoria BC Software Consultant",
  "Victoria BC Technology Consultant",
  "Victoria BC Business Automation",
  "Small Business Software",
  "Software Consultant",
  "Business Automation",
  "Software Integrations",
  "Workflow Automation",
  "Business Operations",
  "Full Stack Developer",
  "Cloud Infrastructure",
  "Data Engineering",
  "Practical AI",
  "AWS",
  "AWS Certified Solutions Architect - Associate",
  "TypeScript",
  "React",
  "Python",
  "SQL",
  "PostgreSQL",
  "Next.js",
] as const;
