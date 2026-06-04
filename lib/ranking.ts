import { candidates, projects } from "@/data/seed";
import type { Candidate, ExtractedCriterion, ProjectEvidence, RankedCandidate, ScoreBreakdown } from "@/lib/types";
import { clamp, normalizeToken, unique } from "@/lib/utils";

const CATEGORY_WEIGHTS = {
  projectEvidence: 0.35,
  technicalSkills: 0.25,
  roleRelevance: 0.2,
  shippingSignals: 0.15,
  bonusSignals: 0.05
};

function projectText(project: ProjectEvidence) {
  return [
    project.title,
    project.summary,
    ...project.stack,
    ...project.featuresBuilt,
    ...project.backendFlows,
    ...project.userFacingInteractions,
    ...project.outcomes,
    ...project.evidenceTags,
    ...project.candidateContribution
  ]
    .map(normalizeToken)
    .join(" ");
}

function criterionAliases(name: string) {
  const token = normalizeToken(name);
  const aliases: Record<string, string[]> = {
    "backend apis": ["api", "backend", "server", "route handler", "edge function"],
    "backend api development": ["api", "backend", "server", "route handler", "edge function"],
    "database experience": ["database", "postgres", "supabase", "sql", "schema", "rls"],
    "responsive ui": ["responsive", "mobile", "desktop", "accessibility", "ui"],
    "automated testing": ["test", "vitest", "testing", "qa"],
    "product thinking": ["product", "workflow", "metrics", "tradeoff"],
    "ai": ["ai", "llm", "openai", "prompt", "agent"],
    "analytics": ["analytics", "dashboard", "metrics", "sql"]
  };
  return unique([token, ...(aliases[token] ?? [])]);
}

function scoreCriterion(criterion: ExtractedCriterion, text: string) {
  const aliases = criterionAliases(criterion.name);
  const matched = aliases.some((alias) => text.includes(alias));
  return matched ? criterion.weight : 0;
}

function average(values: number[]) {
  if (values.length === 0) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function getCandidateProjects(candidate: Candidate) {
  return candidate.projectIds.map((id) => projects.find((project) => project.id === id)).filter((project): project is ProjectEvidence => Boolean(project));
}

function cite(project: ProjectEvidence, evidence: string) {
  return `${evidence} in ${project.title}.`;
}

export function calculateCandidateRanking(candidate: Candidate, criteria: ExtractedCriterion[]): RankedCandidate {
  const candidateProjects = getCandidateProjects(candidate);
  const combinedText = candidateProjects.map(projectText).join(" ");
  const candidateText = normalizeToken([candidate.targetRole, candidate.headline, candidate.bio, candidate.topSkills.join(" "), candidate.bonusSignals.join(" ")].join(" "));

  const criterionScores = criteria.map((criterion) => scoreCriterion(criterion, `${combinedText} ${candidateText}`));
  const technicalSkills = clamp(average(criterionScores));

  const projectEvidence = clamp(
    average(
      candidateProjects.map((project) => {
        const featureDepth = Math.min(1, (project.featuresBuilt.length + project.backendFlows.length + project.userFacingInteractions.length) / 9);
        const contributionDepth = Math.min(1, project.candidateContribution.length / 4);
        const evidenceMatch = criteria.some((criterion) => scoreCriterion(criterion, projectText(project)) > 0) ? 1 : 0.55;
        return (featureDepth * 45 + contributionDepth * 25 + evidenceMatch * 30);
      })
    )
  );

  const roleTerms = normalizeToken(criteria.map((criterion) => criterion.name).join(" "));
  const roleRelevance = clamp(
    (candidateText.includes("full-stack") && roleTerms.includes("react") ? 82 : 45) +
      (criteria.some((criterion) => candidateText.includes(normalizeToken(criterion.name))) ? 12 : 0) +
      (candidateProjects.some((project) => project.evidenceTags.some((tag) => roleTerms.includes(normalizeToken(tag)))) ? 6 : 0)
  );

  const shippingSignals = clamp(
    average(
      candidateProjects.map((project) => {
        const deployment = project.deploymentStatus === "live" ? 35 : project.deploymentStatus === "demo" ? 26 : 18;
        const outcomes = Math.min(35, project.outcomes.length * 10);
        const interactions = Math.min(30, project.userFacingInteractions.length * 6);
        return deployment + outcomes + interactions;
      })
    )
  );

  const bonusSignals = clamp(candidate.bonusSignals.length * 18 + candidateProjects.filter((project) => project.evidenceTags.includes("hackathon")).length * 12);

  const breakdown: ScoreBreakdown = {
    projectEvidence: Math.round(projectEvidence),
    technicalSkills: Math.round(technicalSkills),
    roleRelevance: Math.round(roleRelevance),
    shippingSignals: Math.round(shippingSignals),
    bonusSignals: Math.round(bonusSignals)
  };

  const overall = Math.round(
    breakdown.projectEvidence * CATEGORY_WEIGHTS.projectEvidence +
      breakdown.technicalSkills * CATEGORY_WEIGHTS.technicalSkills +
      breakdown.roleRelevance * CATEGORY_WEIGHTS.roleRelevance +
      breakdown.shippingSignals * CATEGORY_WEIGHTS.shippingSignals +
      breakdown.bonusSignals * CATEGORY_WEIGHTS.bonusSignals
  );

  const matchedCriteria = criteria
    .filter((criterion) => scoreCriterion(criterion, `${combinedText} ${candidateText}`) > 0)
    .map((criterion) => criterion.name);

  const strongestProjects = [...candidateProjects].sort((a, b) => projectText(b).length - projectText(a).length);
  const primary = strongestProjects[0];
  const secondary = strongestProjects[1] ?? primary;

  const strengths = [
    primary ? cite(primary, primary.featuresBuilt[0] ?? "Shipped visible project evidence") : "Published structured project evidence.",
    primary ? cite(primary, primary.backendFlows[0] ?? primary.userFacingInteractions[0] ?? "Documented implementation details") : "Shows implementation details.",
    secondary ? cite(secondary, secondary.outcomes[0] ?? "Shows additional project depth") : "Shows additional project depth."
  ].filter(Boolean);

  const missingFromCriteria = criteria
    .filter((criterion) => !matchedCriteria.includes(criterion.name))
    .slice(0, 2)
    .map((criterion) => `Limited visible evidence for ${criterion.name}.`);

  const gaps = unique([...candidate.gaps, ...candidateProjects.flatMap((project) => project.limitations).slice(0, 2), ...missingFromCriteria]).slice(0, 4);

  return {
    candidate,
    projects: candidateProjects,
    overall,
    breakdown,
    strengths: strengths.slice(0, 3),
    gaps,
    matchedCriteria
  };
}

export function rankCandidates(criteria: ExtractedCriterion[] = []) {
  const activeCriteria = criteria.length > 0 ? criteria : [];
  return candidates
    .map((candidate) => calculateCandidateRanking(candidate, activeCriteria))
    .sort((a, b) => b.overall - a.overall);
}

export function getRankedCandidate(candidateId: string, criteria: ExtractedCriterion[]) {
  return rankCandidates(criteria).find((candidate) => candidate.candidate.id === candidateId) ?? null;
}
