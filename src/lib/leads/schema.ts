import { z } from "zod";
import { capabilities, problems } from "@/content/site";

export function normalizeNeedId(id: string) {
  return (
    ({ scaling: "scale", disconnected: "tools" } as Record<string, string>)[
      id
    ] ?? id
  );
}
export const needOptions = problems.map((problem) => ({
  id: normalizeNeedId(problem.id),
  label: problem.label,
  capabilities: problem.capabilities.map(
    (id) =>
      capabilities.find((capability) => capability.id === id)?.title ?? id,
  ),
}));

export const industryOptions = [
  "Manufacturing",
  "B2B Services",
  "Retail and Commerce",
  "Startups and Technology",
  "Other",
] as const;
export const sizeOptions = [
  "Solo / founding team",
  "2–10 people",
  "11–50 people",
  "51–200 people",
  "201+ people",
] as const;
export const stageOptions = [
  "Exploring possibilities",
  "Defining requirements",
  "Ready to start",
  "Improving an existing system",
] as const;
export const budgetOptions = [
  "Still defining",
  "Under USD 5,000",
  "USD 5,000–15,000",
  "USD 15,000–50,000",
  "USD 50,000+",
] as const;
export const timelineOptions = [
  "Exploring / flexible",
  "Within one month",
  "1–3 months",
  "3–6 months",
  "6+ months",
] as const;
const needIds = needOptions.map((option) => option.id) as [string, ...string[]];
const requiredText = (label: string, min = 2, max = 120) =>
  z
    .string()
    .trim()
    .min(min, `${label} is required.`)
    .max(max, `${label} is too long.`);

export const leadSchema = z
  .object({
    needs: z
      .array(z.enum(needIds))
      .min(1, "Select at least one business need.")
      .max(7)
      .refine(
        (values) => new Set(values).size === values.length,
        "Remove duplicate needs.",
      ),
    industry: z.enum(industryOptions),
    size: z.enum(sizeOptions),
    systems: requiredText("Existing systems and challenges", 10, 3000),
    stage: z.enum(stageOptions),
    budget: z.enum(budgetOptions),
    timeline: z.enum(timelineOptions),
    name: requiredText("Name", 2, 100),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email("Enter a valid email address.")
      .max(254),
    company: requiredText("Company", 2, 160),
    consent: z.literal(true, {
      message: "Consent is required before sending your details.",
    }),
    website: z.string().max(0, "Submission could not be accepted."),
    startedAt: z.number().int().positive(),
  })
  .strict();

export type Lead = z.infer<typeof leadSchema>;
export type LeadDraft = Omit<Lead, "consent"> & { consent: boolean };

export const emptyLead: LeadDraft = {
  needs: [],
  industry: "Manufacturing",
  size: "Solo / founding team",
  systems: "",
  stage: "Exploring possibilities",
  budget: "Still defining",
  timeline: "Exploring / flexible",
  name: "",
  email: "",
  company: "",
  consent: false,
  website: "",
  startedAt: 0,
};

export function recommendedCapabilities(needs: readonly string[]) {
  return Array.from(
    new Set(
      needOptions
        .filter((option) => needs.includes(option.id))
        .flatMap((option) => [...option.capabilities]),
    ),
  );
}

const stepFields: readonly (readonly (keyof LeadDraft)[])[] = [
  ["needs"],
  ["industry", "size"],
  ["systems"],
  ["stage"],
  ["budget", "timeline"],
  ["name", "email", "company"],
  ["consent"],
];

export function stepErrors(
  draft: LeadDraft,
  step: number,
): Record<string, string> {
  const result = leadSchema.safeParse(draft);
  if (result.success) return {};
  const fields = stepFields[step] ?? [];
  return Object.fromEntries(
    result.error.issues
      .filter((issue) => fields.includes(issue.path[0] as keyof LeadDraft))
      .map((issue) => [String(issue.path[0]), issue.message]),
  );
}

export function safeDraft(draft: Partial<LeadDraft>) {
  // Persist business selections only. Never retain contact details, free text or consent.
  return {
    needs: draft.needs,
    industry: draft.industry,
    size: draft.size,
    stage: draft.stage,
    budget: draft.budget,
    timeline: draft.timeline,
  };
}

export function restoreDraft(value: unknown): Partial<LeadDraft> {
  const result = leadSchema
    .pick({
      needs: true,
      industry: true,
      size: true,
      stage: true,
      budget: true,
      timeline: true,
    })
    .partial()
    .safeParse(value);
  return result.success ? result.data : {};
}
