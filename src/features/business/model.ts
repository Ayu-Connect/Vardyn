import { capabilities, problems } from "@/content/site";

export const businessCapabilities = capabilities;

export type CapabilityId = (typeof businessCapabilities)[number]["id"];

type ProblemId = (typeof problems)[number]["id"];
const problemExplanations: Record<ProblemId, string> = {
  customers:
    "Connect acquisition, qualification and CRM handoffs so your team can act on relevant opportunities. Outcomes depend on your market, offer and execution.",
  manual:
    "Map repeatable tasks, connect source systems and introduce supervised automation with clear exception handling.",
  scale:
    "Profile the application, address architectural bottlenecks and build observable infrastructure around real demand.",
  tools:
    "Create shared data flows and defined ownership between existing tools before adding another platform.",
  accounting:
    "Combine structured invoice workflows and reconciliation support with human review and clear financial reporting.",
  product:
    "Validate the product scope, design the core experience and establish a maintainable foundation for release.",
  transformation:
    "Start with a business systems audit, prioritize dependencies and introduce connected improvements in measurable stages.",
};

// Labels, IDs and recommendation mappings have one source shared with the lead form.
export const businessProblems = problems.map((problem) => ({
  ...problem,
  explanation: problemExplanations[problem.id],
}));

export function recommendCapabilities(
  selected: readonly string[],
): CapabilityId[] {
  const ids = new Set<CapabilityId>(
    businessProblems
      .filter((problem) => selected.includes(problem.id))
      .flatMap<CapabilityId>((problem) => [...problem.capabilities]),
  );
  return businessCapabilities
    .filter((capability) => ids.has(capability.id))
    .map((capability) => capability.id);
}

export const simulationControls = [
  {
    id: "automation",
    label: "Automated operations",
    detail: "Route repeatable tasks through a defined workflow.",
  },
  {
    id: "integration",
    label: "Integrated systems",
    detail: "Replace repeated data entry with connected records.",
  },
  {
    id: "crm",
    label: "Connected CRM",
    detail: "Make ownership and next steps visible.",
  },
  {
    id: "ai",
    label: "AI-assisted workflows",
    detail: "Assist triage with human exception review.",
  },
  {
    id: "finance",
    label: "Financial operations",
    detail: "Connect invoice review and reporting.",
  },
  {
    id: "cloud",
    label: "Scalable infrastructure",
    detail: "Introduce monitored, capacity-aware systems.",
  },
] as const;
export type SimulationKey = (typeof simulationControls)[number]["id"];
export type SimulationState = Record<SimulationKey, boolean>;
export const initialSimulation: SimulationState = {
  automation: false,
  integration: false,
  crm: false,
  ai: false,
  finance: false,
  cloud: false,
};

/** Illustrative fixed-weight model; not measured, predictive or a promise of business outcomes. */
export function simulate(state: SimulationState) {
  const n = (key: SimulationKey) => Number(state[key]);
  return {
    workload:
      100 -
      n("automation") * 20 -
      n("integration") * 12 -
      n("crm") * 4 -
      n("ai") * 10 -
      n("finance") * 9,
    visibility:
      20 +
      n("integration") * 20 +
      n("crm") * 20 +
      n("finance") * 20 +
      n("cloud") * 10,
    response:
      24 -
      n("automation") * 5 -
      n("integration") * 3 -
      n("crm") * 4 -
      n("ai") * 4,
    integration:
      10 +
      n("integration") * 40 +
      n("crm") * 15 +
      n("finance") * 15 +
      n("ai") * 10,
    readiness:
      15 +
      n("cloud") * 40 +
      n("integration") * 15 +
      n("automation") * 10 +
      n("crm") * 5 +
      n("finance") * 5,
  };
}

export const architectureModules = [
  {
    id: "digital",
    title: "Website & apps",
    connects: "acquisition",
    description:
      "A digital entry point captures a consented enquiry and passes a structured record into acquisition.",
    output: "Enquiry created",
  },
  {
    id: "acquisition",
    title: "Lead acquisition",
    connects: "crm",
    description:
      "Qualification rules route relevant enquiries to the CRM with their source and business need.",
    output: "Qualified record",
  },
  {
    id: "crm",
    title: "CRM",
    connects: "sales",
    description:
      "A shared customer record gives sales an owner, a history and a next action.",
    output: "Assigned opportunity",
  },
  {
    id: "sales",
    title: "Sales pipelines",
    connects: "agents",
    description:
      "Pipeline stages connect agreed next steps to follow-up and operational handoffs.",
    output: "Approved handoff",
  },
  {
    id: "agents",
    title: "AI agents",
    connects: "workflows",
    description:
      "An assistant prepares a task from approved knowledge; uncertain output goes to a person.",
    output: "Reviewed task",
  },
  {
    id: "workflows",
    title: "Operations",
    connects: "accounting",
    description:
      "Defined workflows track delivery, exceptions and responsibility before finance receives a record.",
    output: "Delivery record",
  },
  {
    id: "accounting",
    title: "Accounting",
    connects: "analytics",
    description:
      "Reviewed transactions and reconciliation status feed financial visibility without bypassing oversight.",
    output: "Reviewed transaction",
  },
  {
    id: "analytics",
    title: "Analytics",
    connects: "cloud",
    description:
      "Connected operational and financial records support dashboards and decision-making.",
    output: "Operational insight",
  },
  {
    id: "cloud",
    title: "Cloud infrastructure",
    connects: "digital",
    description:
      "Observable infrastructure supports the entire loop with monitoring, deployment and capacity controls.",
    output: "Monitored platform",
  },
] as const;

export type InvoiceStage = 0 | 1 | 2 | 3 | 4 | 5;
export const invoiceStages = [
  "Invoice received",
  "Sample information extracted",
  "Expense categorized",
  "Anomaly check complete",
  "Human review required",
  "Transaction recorded",
] as const;
export function advanceInvoice(
  stage: InvoiceStage,
  approved: boolean,
): InvoiceStage {
  if (stage === 4 && !approved) return 4;
  return Math.min(5, stage + 1) as InvoiceStage;
}
