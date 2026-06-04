export type Priority = "high" | "medium" | "nice-to-have";

export type RoleType =
  | "full-stack developer"
  | "frontend developer"
  | "backend developer"
  | "ui/ux designer"
  | "product designer"
  | "data analyst"
  | "ai builder"
  | "product role"
  | "growth or marketing role";

export type ExtractedCriterion = {
  name: string;
  priority: Priority;
  weight: number;
};

export type ExtractedCriteria = {
  role: string;
  seniority: string;
  requiredSkills: ExtractedCriterion[];
  preferredSignals: string[];
  niceToHave: string[];
  source: "openai" | "fallback";
  fallbackReason?: string;
};

export type ProjectEvidence = {
  id: string;
  title: string;
  summary: string;
  candidateContribution: string[];
  stack: string[];
  featuresBuilt: string[];
  backendFlows: string[];
  userFacingInteractions: string[];
  deploymentStatus: "live" | "demo" | "prototype";
  outcomes: string[];
  screenshots: string[];
  previewMode: "embedded-live" | "external-live" | "local-interactive-demo" | "gallery";
  previewUrl?: string;
  externalUrl?: string;
  githubUrl?: string;
  evidenceTags: string[];
  limitations: string[];
  visualTone: string;
};

export type Candidate = {
  id: string;
  name: string;
  avatar: string;
  targetRole: RoleType;
  headline: string;
  bio: string;
  location: string;
  topSkills: string[];
  bonusSignals: string[];
  gaps: string[];
  projectIds: string[];
};

export type ScoreBreakdown = {
  projectEvidence: number;
  technicalSkills: number;
  roleRelevance: number;
  shippingSignals: number;
  bonusSignals: number;
};

export type RankedCandidate = {
  candidate: Candidate;
  projects: ProjectEvidence[];
  overall: number;
  breakdown: ScoreBreakdown;
  strengths: string[];
  gaps: string[];
  matchedCriteria: string[];
};

export type ShortlistEntry = {
  candidateId: string;
  savedAt: string;
};
