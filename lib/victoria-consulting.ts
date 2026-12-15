// SEO: See docs/seo.md; update it if this file's content changes.
export const victoriaConsulting = {
  path: "/victoria-software-consulting",
  title:
    "Victoria Software Consulting for Small Businesses | Lukas Stinson",
  description:
    "Lukas Stinson helps Victoria small businesses connect software, automate workflows and build practical systems that simplify day-to-day operations.",
  location:
    "Independent software and technology consulting in Victoria, British Columbia.",
} as const;

export const localBusinessFacts = [
  {
    value: "400,000",
    label: "people served by Victoria as the Capital Region's economic centre",
    source: "City of Victoria",
  },
  {
    value: "1,400",
    label:
      "nearly 1,400 businesses connected and represented through the regional chamber",
    source: "Greater Victoria Chamber of Commerce",
  },
  {
    value: "375+",
    label: "ventures supported by the UVic Innovation Centre",
    source: "UVic Innovation Centre",
  },
] as const;

export const digitalBarriers = [
  {
    value: "51%",
    title: "Limited digital skills",
    finding:
      "Canadian SMEs cited a lack of digital knowledge or skills as a barrier to adopting new technology.",
    response:
      "I explain the options in plain language, map the workflow and leave you with a system your team can understand.",
  },
  {
    value: "49%",
    title: "Not enough time to investigate",
    finding:
      "Nearly half said they did not have enough time to explore available technology.",
    response:
      "I take responsibility for the technical evaluation, narrow the choices and start with one useful improvement rather than a long list of tools.",
  },
  {
    value: "48%",
    title: "Setup and investment costs",
    finding:
      "High setup and investment costs made it harder for smaller firms to move forward.",
    response:
      "I look first at the software you already pay for. Connecting or improving an existing tool is often a more practical answer than replacing it.",
  },
  {
    value: "43%",
    title: "Difficulty finding the right fit",
    finding:
      "SMEs reported difficulty finding technology that met their specific needs.",
    response:
      "I start with how your business actually operates, then choose between configuration, integration or custom development.",
  },
] as const;

export const consultingApproach = [
  {
    number: "01",
    title: "Connect what is already there",
    description:
      "I check whether your current software can exchange information or handle the workflow before recommending something new.",
  },
  {
    number: "02",
    title: "Automate the repeatable work",
    description:
      "I focus on the handoffs, follow-ups, data entry and reporting steps that consume time without needing judgement.",
  },
  {
    number: "03",
    title: "Build only where it adds value",
    description:
      "If an existing platform cannot cover the need, I build a focused tool around the real workflow and keep it maintainable.",
  },
] as const;

export const consultingFaqs = [
  {
    question: "Do you work with solo operators and very small teams?",
    answer:
      "Yes. The work is scoped around the problem and the size of the operation. A useful starting point can be a single workflow, integration or reporting process.",
  },
  {
    question: "Do I need to know which technology I need?",
    answer:
      "No. Start with what is taking too much time or not working. I can help determine whether the answer is a process change, an existing tool, an integration or custom software.",
  },
  {
    question: "Can you work with the software we already use?",
    answer:
      "That is usually the first option I investigate. Many business problems can be improved by connecting or configuring existing tools before replacing them.",
  },
  {
    question: "What technology work is outside your scope?",
    answer:
      "My focus is business software, workflow automation, integrations, data and custom applications. I do not provide computer repair, hardware installation, cybersecurity or managed IT support.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes. I offer ongoing monthly support and maintenance for the systems I build, including improvements, issue resolution and further work as your business changes. The monthly arrangement is scoped to the system and support you need.",
  },
  {
    question: "Can you work with a business outside Victoria?",
    answer:
      "Yes. I am based in Victoria, BC, but software, automation and integration work can often be delivered remotely.",
  },
] as const;
