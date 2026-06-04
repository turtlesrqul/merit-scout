import type { ExtractedCriteria, ExtractedCriterion, Priority } from "@/lib/types";
import { clamp } from "@/lib/utils";

export const SAMPLE_FULL_STACK_JD = `Full-Stack Developer Intern

We are looking for a junior full-stack developer who can ship product features end to end. The role requires React, TypeScript, responsive UI, backend API development, authentication, database-backed workflows, and clear product thinking. Experience with Supabase or Postgres is useful. Strong candidates have shipped live or demo products, can explain tradeoffs, and show evidence of polished user flows. Nice to have: automated tests, hackathon experience, analytics dashboards, and AI-assisted features.`;

export const FALLBACK_CRITERIA: ExtractedCriteria = {
  role: "Full-Stack Developer",
  seniority: "Junior",
  source: "fallback",
  fallbackReason: "Used deterministic sample criteria.",
  requiredSkills: [
    { name: "React", priority: "high", weight: 90 },
    { name: "Backend APIs", priority: "high", weight: 85 },
    { name: "Database experience", priority: "high", weight: 80 },
    { name: "Responsive UI", priority: "medium", weight: 55 },
    { name: "Automated testing", priority: "nice-to-have", weight: 25 }
  ],
  preferredSignals: [
    "Shipped product evidence",
    "Database-backed workflows",
    "Responsive UI",
    "Authentication",
    "Public demo or prototype"
  ],
  niceToHave: ["Automated testing", "Hackathon experience", "Analytics", "AI-assisted features"]
};

const PRIORITIES: Priority[] = ["high", "medium", "nice-to-have"];

function priorityFromWeight(weight: number): Priority {
  if (weight >= 75) return "high";
  if (weight >= 40) return "medium";
  return "nice-to-have";
}

export function normalizeCriterion(input: Partial<ExtractedCriterion>): ExtractedCriterion | null {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (!name) return null;

  const rawWeight = Number(input.weight);
  const weight = Number.isFinite(rawWeight) ? Math.round(clamp(rawWeight)) : 50;
  const priority = PRIORITIES.includes(input.priority as Priority)
    ? (input.priority as Priority)
    : priorityFromWeight(weight);

  return { name, priority, weight };
}

export function sanitizeExtractedCriteria(value: unknown, fallbackReason?: string): ExtractedCriteria {
  if (!value || typeof value !== "object") {
    return { ...FALLBACK_CRITERIA, fallbackReason: fallbackReason ?? "AI response was not an object." };
  }

  const record = value as Record<string, unknown>;
  const requiredSkills = Array.isArray(record.requiredSkills)
    ? record.requiredSkills
        .map((entry) => normalizeCriterion(entry as Partial<ExtractedCriterion>))
        .filter((entry): entry is ExtractedCriterion => Boolean(entry))
        .slice(0, 8)
    : [];

  if (requiredSkills.length === 0) {
    return { ...FALLBACK_CRITERIA, fallbackReason: fallbackReason ?? "AI returned no usable criteria." };
  }

  const safeStringArray = (input: unknown) =>
    Array.isArray(input)
      ? input.filter((entry): entry is string => typeof entry === "string").map((entry) => entry.trim()).filter(Boolean).slice(0, 8)
      : [];

  return {
    role: typeof record.role === "string" && record.role.trim() ? record.role.trim() : "Custom Role",
    seniority: typeof record.seniority === "string" && record.seniority.trim() ? record.seniority.trim() : "Unspecified",
    requiredSkills,
    preferredSignals: safeStringArray(record.preferredSignals),
    niceToHave: safeStringArray(record.niceToHave),
    source: "openai"
  };
}

export function fallbackCriteria(reason: string): ExtractedCriteria {
  return { ...FALLBACK_CRITERIA, fallbackReason: reason };
}
