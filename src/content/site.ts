export const capabilities = [
  {
    id: "engineering",
    verb: "Build",
    title: "Digital Engineering",
    short: "Digital products. Built with purpose.",
    description: "Digital products engineered around real business challenges.",
    path: "/capabilities/engineering",
    services: [
      "Website development",
      "Web application development",
      "Mobile application development",
      "Custom software engineering",
      "SaaS development",
      "Enterprise software",
      "ERP and CRM development",
      "E-commerce platforms",
      "API development",
      "System integrations",
      "Legacy system modernization",
    ],
    challenge:
      "A product should make the business stronger, not add another disconnected tool.",
    architecture:
      "Customer experience → API and domain services → secure data layer → business systems",
    outcome:
      "A maintainable product architecture aligned with the way your teams and customers work.",
  },
  {
    id: "intelligence",
    verb: "Automate",
    title: "Artificial Intelligence",
    short: "Intelligence in the everyday.",
    description: "Intelligence embedded into the way businesses operate.",
    path: "/capabilities/intelligence",
    services: [
      "Custom AI agents",
      "Intelligent workflow automation",
      "Business process automation",
      "AI customer support systems",
      "RAG and knowledge systems",
      "Document intelligence",
      "Data analytics",
      "Predictive systems",
      "Multi-agent workflows",
      "AI integrations",
    ],
    challenge:
      "Repetitive work consumes attention that people could spend on decisions.",
    architecture:
      "Source systems → governed knowledge → AI-assisted workflow → human review → audit trail",
    outcome:
      "Purposeful automation with defined boundaries, escalation paths and human accountability.",
  },
  {
    id: "growth",
    verb: "Grow",
    title: "Growth & Acquisition",
    short: "Connect with your next customers.",
    description:
      "Engineering the systems that connect businesses with their next customers.",
    path: "/capabilities/growth",
    services: [
      "B2B lead generation",
      "Customer acquisition systems",
      "Sales funnel development",
      "Appointment setting",
      "Lead qualification",
      "Sales intelligence",
      "Marketing automation",
      "Outreach infrastructure",
      "Conversion optimization",
    ],
    challenge:
      "Acquisition becomes harder to improve when channels and sales teams work in isolation.",
    architecture:
      "Audience research → acquisition channels → qualification → CRM → sales feedback",
    outcome:
      "A measurable customer journey with visibility into the next action. Results depend on the market, offer and execution.",
  },
  {
    id: "operations",
    verb: "Connect",
    title: "Business Operations",
    short: "Less friction. More connection.",
    description: "Transforming fragmented processes into connected operations.",
    path: "/capabilities/operations",
    services: [
      "CRM implementation",
      "Sales pipeline development",
      "Data pipeline development",
      "Operational workflows",
      "Business process management",
      "Internal dashboards",
      "System integrations",
      "Reporting automation",
      "Inventory management solutions",
      "Operational optimization",
    ],
    challenge:
      "Spreadsheets, duplicated records and manual handoffs obscure the state of the business.",
    architecture:
      "CRM and business events → integrations → operational workflows → shared dashboards",
    outcome:
      "Clearer ownership, traceable handoffs and a consistent view of operational information.",
  },
  {
    id: "scale",
    verb: "Scale",
    title: "Cloud & Scalability",
    short: "Ready for the next stage.",
    description: "Infrastructure engineered for the next stage of growth.",
    path: "/capabilities/scale",
    services: [
      "Cloud infrastructure",
      "DevOps",
      "CI/CD pipelines",
      "Infrastructure migration",
      "Application scalability",
      "Database optimization",
      "Performance engineering",
      "System monitoring",
      "Infrastructure security",
      "Managed technology services",
    ],
    challenge:
      "Growth exposes fragile infrastructure and expensive operational shortcuts.",
    architecture:
      "Versioned code → verified delivery → scalable runtime → monitoring → incident response",
    outcome:
      "Infrastructure decisions grounded in reliability requirements, observed demand and sustainable operating costs.",
  },
  {
    id: "aegis-ai",
    verb: "Manage",
    title: "Aegis AI",
    short: "Clarity in every transaction.",
    description:
      "Intelligent accounting. Human expertise. Greater financial visibility.",
    path: "/aegis-ai",
    services: [
      "Outsourced accounting",
      "Bookkeeping",
      "Expense management",
      "Invoice processing",
      "Bank reconciliation",
      "Accounts payable",
      "Accounts receivable",
      "Financial reporting",
      "Cash flow monitoring",
      "AI-assisted expense categorization",
      "Financial anomaly identification",
      "Virtual finance operations",
    ],
    challenge:
      "Financial information loses its value when it arrives late or requires repetitive reconciliation.",
    architecture:
      "Source documents → AI-assisted classification → exception checks → human review → reporting",
    outcome:
      "More organized financial operations with appropriate human oversight. No guarantee of compliance or error-free outcomes.",
  },
] as const;
export const problems = [
  {
    id: "customers",
    label: "We need more customers.",
    capabilities: ["growth", "operations"],
  },
  {
    id: "manual",
    label: "Our operations are too manual.",
    capabilities: ["intelligence", "operations"],
  },
  {
    id: "scale",
    label: "Our software cannot scale.",
    capabilities: ["engineering", "scale"],
  },
  {
    id: "tools",
    label: "Our teams use disconnected tools.",
    capabilities: ["operations", "engineering", "intelligence"],
  },
  {
    id: "accounting",
    label: "Our accounting consumes too much time.",
    capabilities: ["aegis-ai", "intelligence"],
  },
  {
    id: "product",
    label: "We need to build a new digital product.",
    capabilities: ["engineering", "scale"],
  },
  {
    id: "transformation",
    label: "We need a complete business transformation.",
    capabilities: [
      "engineering",
      "intelligence",
      "growth",
      "operations",
      "scale",
      "aegis-ai",
    ],
  },
] as const;
export const industries = [
  {
    name: "Manufacturing",
    slug: "manufacturing",
    label: "From shop floor to shared intelligence.",
    challenge:
      "Disconnected inventory, manual production reporting and limited visibility across procurement and finance.",
    solution:
      "Connect ERP and inventory events to operational dashboards, exception workflows and human-reviewed financial reporting.",
    capabilities: ["Business Operations", "Digital Engineering", "Aegis AI"],
    demo: "Enterprise operations dashboard",
    href: "/work#operations",
  },
  {
    name: "B2B Services",
    slug: "b2b-services",
    label: "A connected client lifecycle.",
    challenge:
      "Unqualified enquiries, fragmented client records and manual handoffs between sales and delivery.",
    solution:
      "Unify acquisition, qualification, CRM and delivery workflows with clear ownership and a shared reporting layer.",
    capabilities: [
      "Growth & Acquisition",
      "Business Operations",
      "Artificial Intelligence",
    ],
    demo: "Intelligent CRM",
    href: "/work#crm",
  },
  {
    name: "Retail & Commerce",
    slug: "retail-commerce",
    label: "One view of a moving business.",
    challenge:
      "Orders, inventory, customer conversations and payment reconciliation spread across separate platforms.",
    solution:
      "Connect commerce APIs, inventory systems, support knowledge and financial workflows in a traceable operational architecture.",
    capabilities: [
      "Digital Engineering",
      "Artificial Intelligence",
      "Aegis AI",
    ],
    demo: "Aegis AI workspace",
    href: "/aegis-ai#demo",
  },
  {
    name: "Startups & Technology",
    slug: "startups-technology",
    label: "Build deliberately. Scale responsibly.",
    challenge:
      "Moving from a promising product to reliable delivery without accumulating fragile systems.",
    solution:
      "Pair product engineering with CI/CD, observable infrastructure and focused automation around real usage.",
    capabilities: [
      "Digital Engineering",
      "Cloud & Scalability",
      "Artificial Intelligence",
    ],
    demo: "Scalable digital platform",
    href: "/work#platform",
  },
] as const;
export const approach = [
  {
    name: "Discover",
    text: "Understand the business, its people and the systems already in place. Define the problem before choosing technology.",
    deliverable: "A shared challenge map and measurable acceptance criteria.",
  },
  {
    name: "Architect",
    text: "Map how products, people, data and workflows should connect. Make security, accessibility and operating costs part of the design.",
    deliverable:
      "A connected architecture and a practical implementation roadmap.",
  },
  {
    name: "Engineer",
    text: "Build in focused increments. Test the important paths and make progress visible through working demonstrations.",
    deliverable: "Reviewed, tested systems with clear ownership.",
  },
  {
    name: "Integrate",
    text: "Connect the new capabilities to daily operations. Validate data, handoffs and permissions with the people who use them.",
    deliverable: "Verified integrations, documentation and team onboarding.",
  },
  {
    name: "Evolve",
    text: "Observe how the systems perform, learn from actual use and improve the next constraint.",
    deliverable: "A prioritized improvement cycle grounded in evidence.",
  },
] as const;
