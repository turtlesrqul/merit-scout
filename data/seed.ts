import type { Candidate, ProjectEvidence } from "@/lib/types";

export const projects: ProjectEvidence[] = [
  {
    id: "campus-marketplace",
    title: "Campus Marketplace",
    summary: "A two-sided student marketplace for listings, saved items, seller dashboards, and authenticated posting.",
    candidateContribution: [
      "Owned React listing cards, filter flows, and responsive seller dashboard.",
      "Implemented Supabase auth state, listing CRUD, and image preview handling.",
      "Designed the evidence-first project page used during the demo."
    ],
    stack: ["React", "TypeScript", "Next.js", "Supabase", "Postgres", "Tailwind"],
    featuresBuilt: ["Responsive listing grid", "Seller dashboard", "Saved listings", "Search filters", "Image previews"],
    backendFlows: ["Supabase authentication", "Postgres listing tables", "RLS policies", "Server route validation"],
    userFacingInteractions: ["Filter by category", "Save item", "Open seller dashboard", "Create listing"],
    deploymentStatus: "demo",
    outcomes: ["Ran live demo with 42 seeded listings", "Reduced buyer search flow to two clicks"],
    screenshots: ["marketplace-listings", "marketplace-seller"],
    previewMode: "local-interactive-demo",
    evidenceTags: ["react", "database", "supabase", "responsive", "full-stack", "shipping"],
    limitations: ["No visible automated test suite.", "Payments are intentionally out of scope."],
    visualTone: "Warm student commerce interface with yellow highlights and dense product cards."
  },
  {
    id: "finance-dashboard",
    title: "Pocket Finance Dashboard",
    summary: "A personal finance dashboard with budgeting, category trends, alerts, and spending goals.",
    candidateContribution: [
      "Built dashboard cards, budget sliders, and category trend states.",
      "Modeled transaction categories and monthly spending summaries.",
      "Added empty and warning states for budget overruns."
    ],
    stack: ["React", "TypeScript", "Chart UI", "Local storage", "Tailwind"],
    featuresBuilt: ["Budget progress", "Category analytics", "Savings goals", "Alert states"],
    backendFlows: ["Local persisted transactions", "Schema-like seed normalization"],
    userFacingInteractions: ["Adjust budget", "Filter categories", "Toggle month", "Inspect transactions"],
    deploymentStatus: "prototype",
    outcomes: ["Prototype tested with five student users", "Clear visual explanation of spending drift"],
    screenshots: ["finance-overview", "finance-alerts"],
    previewMode: "local-interactive-demo",
    evidenceTags: ["analytics", "dashboard", "responsive", "product thinking", "frontend"],
    limitations: ["Backend evidence is lighter than UI evidence.", "No bank API integration."],
    visualTone: "Cool mint and ink dashboard with compact metric rows."
  },
  {
    id: "volunteer-coordination",
    title: "Volunteer Coordination App",
    summary: "A scheduling tool for nonprofit volunteer shifts, check-ins, and team capacity planning.",
    candidateContribution: [
      "Created shift board and volunteer status interactions.",
      "Designed coordination states for late, checked-in, and open shifts.",
      "Wrote role-based flow notes for coordinator and volunteer use."
    ],
    stack: ["Next.js", "React", "Supabase", "Postgres", "Email workflow"],
    featuresBuilt: ["Shift board", "Volunteer roster", "Check-in states", "Coordinator notes"],
    backendFlows: ["Shift assignment records", "Availability table", "Notification queue design"],
    userFacingInteractions: ["Assign volunteer", "Mark check-in", "Filter by location", "Open shift detail"],
    deploymentStatus: "demo",
    outcomes: ["Modeled 120 volunteer shifts for a food drive scenario", "Reduced coordinator status ambiguity"],
    screenshots: ["volunteer-board", "volunteer-roster"],
    previewMode: "local-interactive-demo",
    evidenceTags: ["backend", "database", "workflow", "collaboration", "shipping"],
    limitations: ["Notification delivery was mocked.", "Limited visual polish compared with top projects."],
    visualTone: "Operational board with green status rails and schedule density."
  },
  {
    id: "ai-study-planner",
    title: "AI Study Planner",
    summary: "A study planning assistant that turns exams and weak topics into a week-by-week study plan.",
    candidateContribution: [
      "Built prompt flow and deterministic backup planner.",
      "Created timeline UI, topic confidence sliders, and plan regeneration.",
      "Documented guardrails for hallucination and source-free advice."
    ],
    stack: ["React", "OpenAI", "TypeScript", "Prompt design", "Local storage"],
    featuresBuilt: ["Topic sliders", "AI plan generation", "Regenerate plan", "Study streaks"],
    backendFlows: ["Server-side OpenAI call design", "Fallback planner rules", "Input validation"],
    userFacingInteractions: ["Edit topic confidence", "Generate plan", "Mark session complete", "Change exam date"],
    deploymentStatus: "demo",
    outcomes: ["Hackathon finalist", "Produced explainable study plans from structured inputs"],
    screenshots: ["study-plan", "study-topics"],
    previewMode: "local-interactive-demo",
    evidenceTags: ["ai", "openai", "fallback", "product thinking", "hackathon"],
    limitations: ["Limited database evidence.", "Model evaluation is qualitative."],
    visualTone: "Focused planner with timeline blocks and blue/yellow study states."
  },
  {
    id: "clinic-booking",
    title: "Clinic Booking Flow",
    summary: "A patient booking prototype covering provider selection, appointment slots, intake, and confirmation.",
    candidateContribution: [
      "Mapped appointment flow and error states.",
      "Built accessible form screens and confirmation summary.",
      "Created design system notes for healthcare readability."
    ],
    stack: ["Figma", "React", "Accessibility", "Design systems", "Tailwind"],
    featuresBuilt: ["Provider cards", "Slot picker", "Intake form", "Confirmation screen"],
    backendFlows: ["Availability model sketch", "Appointment payload validation"],
    userFacingInteractions: ["Pick provider", "Select slot", "Complete intake", "Review confirmation"],
    deploymentStatus: "prototype",
    outcomes: ["Reduced prototype booking path from seven screens to four", "Accessibility checklist completed"],
    screenshots: ["clinic-slots", "clinic-confirm"],
    previewMode: "local-interactive-demo",
    evidenceTags: ["ux", "responsive", "accessibility", "product design", "frontend"],
    limitations: ["Backend implementation is mostly modeled, not shipped.", "No production integration."],
    visualTone: "Calm healthcare UI with spacious forms and clear status cues."
  },
  {
    id: "sustainability-tracker",
    title: "Sustainability Tracker",
    summary: "A campus sustainability tracker for habits, carbon estimates, neighborhood challenges, and impact summaries.",
    candidateContribution: [
      "Built habit logging and impact summary visuals.",
      "Designed challenge cards and progress feedback.",
      "Validated copy with student sustainability club volunteers."
    ],
    stack: ["React", "Data visualization", "CSV data", "Tailwind"],
    featuresBuilt: ["Habit logger", "Impact cards", "Challenge feed", "Progress chart"],
    backendFlows: ["CSV import design", "Local persisted habits"],
    userFacingInteractions: ["Log habit", "Join challenge", "Toggle impact period", "Inspect progress"],
    deploymentStatus: "prototype",
    outcomes: ["Club demo used for Earth Week planning", "Clearer action-to-impact explanation"],
    screenshots: ["sustainability-log", "sustainability-impact"],
    previewMode: "local-interactive-demo",
    evidenceTags: ["data", "dashboard", "frontend", "visualization", "collaboration"],
    limitations: ["No live backend.", "Carbon estimates are simplified."],
    visualTone: "Fresh green visual system with simple charts and community cards."
  },
  {
    id: "creator-analytics",
    title: "Creator Analytics Studio",
    summary: "A lightweight analytics workspace for creators to compare posts, channels, audience retention, and experiments.",
    candidateContribution: [
      "Modeled analytics metrics and comparison states.",
      "Built dashboard UI for retention, traffic, and content experiments.",
      "Added summary copy that translates metrics into next actions."
    ],
    stack: ["React", "TypeScript", "SQL", "Analytics", "Charts"],
    featuresBuilt: ["Retention chart", "Post comparison", "Experiment notes", "Audience segments"],
    backendFlows: ["SQL-style metric model", "Event taxonomy", "Segment aggregation"],
    userFacingInteractions: ["Compare posts", "Filter channel", "Inspect retention", "Save experiment note"],
    deploymentStatus: "demo",
    outcomes: ["Simulated 90 days of creator data", "Helped identify strongest content hooks"],
    screenshots: ["creator-overview", "creator-compare"],
    previewMode: "local-interactive-demo",
    evidenceTags: ["analytics", "sql", "dashboard", "data", "growth"],
    limitations: ["Uses seeded analytics rather than live platform APIs.", "Engineering depth is analytics-heavy."],
    visualTone: "Editorial analytics console with coral highlights and dense insight cards."
  },
  {
    id: "inventory-system",
    title: "Lightweight Inventory System",
    summary: "An inventory workflow for small teams with stock counts, reorder alerts, audit notes, and supplier status.",
    candidateContribution: [
      "Built stock table, reorder rules, and audit note interactions.",
      "Designed API contracts for item updates and supplier status.",
      "Created realistic edge cases for low-stock and duplicate SKUs."
    ],
    stack: ["Next.js", "React", "Postgres", "API routes", "Vitest"],
    featuresBuilt: ["Inventory table", "Reorder alerts", "Supplier statuses", "Audit trail"],
    backendFlows: ["REST-style item updates", "Postgres schema", "Validation rules", "Vitest coverage"],
    userFacingInteractions: ["Edit stock count", "Acknowledge reorder", "Filter supplier", "Open audit detail"],
    deploymentStatus: "demo",
    outcomes: ["Automated reorder watchlist for 32 seeded SKUs", "Included unit tests for reorder thresholds"],
    screenshots: ["inventory-table", "inventory-audit"],
    previewMode: "local-interactive-demo",
    evidenceTags: ["backend", "api", "postgres", "testing", "full-stack", "shipping"],
    limitations: ["Visual design is functional rather than expressive.", "No barcode hardware integration."],
    visualTone: "Quiet operations table with strong status badges and audit drawer."
  }
];

export const candidates: Candidate[] = [
  {
    id: "maya-chen",
    name: "Maya Chen",
    avatar: "MC",
    targetRole: "full-stack developer",
    headline: "Full-stack builder shipping student marketplace and inventory workflows.",
    bio: "Maya is strongest when a product needs React polish, database workflows, and enough backend structure to demo end to end.",
    location: "Austin, TX",
    topSkills: ["React", "TypeScript", "Supabase", "Postgres", "Responsive UI", "API routes"],
    bonusSignals: ["Hackathon winner", "Public demo", "Strong product polish"],
    gaps: ["Limited production monitoring evidence."],
    projectIds: ["campus-marketplace", "inventory-system", "ai-study-planner"]
  },
  {
    id: "eli-rodriguez",
    name: "Eli Rodriguez",
    avatar: "ER",
    targetRole: "backend developer",
    headline: "Backend-minded developer focused on data models, APIs, and operational workflows.",
    bio: "Eli has strong schema and workflow evidence, with less emphasis on visual polish.",
    location: "Chicago, IL",
    topSkills: ["Postgres", "API routes", "Supabase", "Vitest", "Workflow design"],
    bonusSignals: ["Testing evidence", "Operational thinking"],
    gaps: ["Frontend polish is serviceable but not standout."],
    projectIds: ["inventory-system", "volunteer-coordination", "campus-marketplace"]
  },
  {
    id: "nora-patel",
    name: "Nora Patel",
    avatar: "NP",
    targetRole: "frontend developer",
    headline: "Frontend developer with polished responsive product surfaces.",
    bio: "Nora shines on interaction quality and accessible UI, with lighter backend depth.",
    location: "Raleigh, NC",
    topSkills: ["React", "Accessibility", "Responsive UI", "Tailwind", "Design systems"],
    bonusSignals: ["Accessibility checklist", "Strong visual polish"],
    gaps: ["Limited custom API evidence.", "Database experience is mostly modeled."],
    projectIds: ["clinic-booking", "finance-dashboard", "sustainability-tracker"]
  },
  {
    id: "samira-okafor",
    name: "Samira Okafor",
    avatar: "SO",
    targetRole: "ai builder",
    headline: "AI product builder with fallback-aware workflows and prompt guardrails.",
    bio: "Samira is best for AI-enabled tools where the model is useful but not the whole product.",
    location: "Atlanta, GA",
    topSkills: ["OpenAI", "Prompt design", "React", "Fallback logic", "Product thinking"],
    bonusSignals: ["Hackathon finalist", "Clear AI guardrails"],
    gaps: ["Database-backed evidence is thinner than AI workflow evidence."],
    projectIds: ["ai-study-planner", "campus-marketplace", "creator-analytics"]
  },
  {
    id: "leo-martin",
    name: "Leo Martin",
    avatar: "LM",
    targetRole: "data analyst",
    headline: "Data analyst translating metrics into practical product recommendations.",
    bio: "Leo brings analytics, SQL-style modeling, and decision-facing dashboards.",
    location: "Denver, CO",
    topSkills: ["SQL", "Analytics", "Dashboards", "Experiment design", "Data visualization"],
    bonusSignals: ["Strong insight writing", "Experiment mindset"],
    gaps: ["Limited authentication or CRUD workflow evidence."],
    projectIds: ["creator-analytics", "finance-dashboard", "sustainability-tracker"]
  },
  {
    id: "ivy-williams",
    name: "Ivy Williams",
    avatar: "IW",
    targetRole: "product designer",
    headline: "Product designer with accessible flows and careful interaction rationale.",
    bio: "Ivy is strongest on user journeys and usability, with enough frontend to prototype.",
    location: "Portland, OR",
    topSkills: ["UX", "Figma", "Accessibility", "Prototyping", "React"],
    bonusSignals: ["User testing", "Clear design rationale"],
    gaps: ["Backend implementation is mostly conceptual."],
    projectIds: ["clinic-booking", "sustainability-tracker", "finance-dashboard"]
  },
  {
    id: "omar-hassan",
    name: "Omar Hassan",
    avatar: "OH",
    targetRole: "full-stack developer",
    headline: "Pragmatic full-stack developer with workflow-heavy demos.",
    bio: "Omar can ship operational tools and explain tradeoffs, though his UI is quieter.",
    location: "Minneapolis, MN",
    topSkills: ["Next.js", "Postgres", "API routes", "React", "Workflow design"],
    bonusSignals: ["Fast shipping", "Audit-trail thinking"],
    gaps: ["Visual identity is less distinctive.", "AI experience is limited."],
    projectIds: ["inventory-system", "volunteer-coordination", "finance-dashboard"]
  },
  {
    id: "zoe-kim",
    name: "Zoe Kim",
    avatar: "ZK",
    targetRole: "growth or marketing role",
    headline: "Growth-minded builder combining creator analytics and product experiments.",
    bio: "Zoe is a strong fit for growth/product analytics roles, less so for backend-heavy engineering roles.",
    location: "Los Angeles, CA",
    topSkills: ["Analytics", "Growth experiments", "Dashboard design", "Content strategy"],
    bonusSignals: ["Strong narrative polish", "Experiment notes"],
    gaps: ["Limited backend API implementation evidence."],
    projectIds: ["creator-analytics", "sustainability-tracker", "clinic-booking"]
  },
  {
    id: "ben-adler",
    name: "Ben Adler",
    avatar: "BA",
    targetRole: "backend developer",
    headline: "Systems-oriented backend learner with testing and schema strengths.",
    bio: "Ben has concrete backend evidence but weaker product storytelling than the top candidates.",
    location: "Boston, MA",
    topSkills: ["Postgres", "Testing", "API contracts", "Validation", "Supabase"],
    bonusSignals: ["Unit testing", "Schema discipline"],
    gaps: ["Few polished user-facing flows.", "Limited collaboration evidence."],
    projectIds: ["inventory-system", "volunteer-coordination"]
  },
  {
    id: "alina-santos",
    name: "Alina Santos",
    avatar: "AS",
    targetRole: "frontend developer",
    headline: "Frontend-heavy candidate with strong visual systems and lightweight data flows.",
    bio: "Alina is strongest for polished UI and responsive interaction work.",
    location: "Miami, FL",
    topSkills: ["React", "Tailwind", "Responsive UI", "Design systems", "Charts"],
    bonusSignals: ["High polish", "Fast prototyping"],
    gaps: ["Limited server-side implementation.", "Testing evidence is not visible."],
    projectIds: ["finance-dashboard", "clinic-booking", "creator-analytics"]
  },
  {
    id: "darius-king",
    name: "Darius King",
    avatar: "DK",
    targetRole: "product role",
    headline: "Product-minded operator who frames workflows and adoption clearly.",
    bio: "Darius is persuasive around user problems, outcomes, and demo readiness.",
    location: "Oakland, CA",
    topSkills: ["Product thinking", "User research", "Workflow design", "Metrics", "Collaboration"],
    bonusSignals: ["Leadership", "Stakeholder interviews"],
    gaps: ["Engineering implementation is less deep than product framing."],
    projectIds: ["volunteer-coordination", "sustainability-tracker", "clinic-booking"]
  },
  {
    id: "talia-nguyen",
    name: "Talia Nguyen",
    avatar: "TN",
    targetRole: "ui/ux designer",
    headline: "UX designer focused on accessible booking and public-service flows.",
    bio: "Talia brings strong interaction design and accessibility evidence.",
    location: "Seattle, WA",
    topSkills: ["UX", "Accessibility", "Figma", "Prototyping", "User flows"],
    bonusSignals: ["Usability testing", "Clear visual hierarchy"],
    gaps: ["Limited code-level backend proof."],
    projectIds: ["clinic-booking", "volunteer-coordination"]
  },
  {
    id: "marcus-brooks",
    name: "Marcus Brooks",
    avatar: "MB",
    targetRole: "full-stack developer",
    headline: "Balanced full-stack candidate with marketplace and volunteer workflow evidence.",
    bio: "Marcus is solid across React, Supabase, and real workflow modeling, with moderate polish.",
    location: "Philadelphia, PA",
    topSkills: ["React", "Supabase", "Postgres", "Responsive UI", "Workflow design"],
    bonusSignals: ["Collaboration evidence", "Demo-ready projects"],
    gaps: ["Automated testing evidence is sparse."],
    projectIds: ["campus-marketplace", "volunteer-coordination", "sustainability-tracker"]
  },
  {
    id: "priya-menon",
    name: "Priya Menon",
    avatar: "PM",
    targetRole: "ai builder",
    headline: "AI workflow builder with analytics and study planning prototypes.",
    bio: "Priya connects AI workflows to user-facing tools but needs stronger backend depth.",
    location: "San Jose, CA",
    topSkills: ["OpenAI", "React", "Analytics", "Prompt design", "Fallback logic"],
    bonusSignals: ["AI guardrails", "Strong demo narrative"],
    gaps: ["Limited database schema evidence."],
    projectIds: ["ai-study-planner", "creator-analytics", "finance-dashboard"]
  },
  {
    id: "grace-lee",
    name: "Grace Lee",
    avatar: "GL",
    targetRole: "data analyst",
    headline: "Analytics candidate with sustainability and creator data storytelling.",
    bio: "Grace is strong on data communication and moderate on technical implementation.",
    location: "New York, NY",
    topSkills: ["Data visualization", "Analytics", "SQL", "Dashboard design", "Storytelling"],
    bonusSignals: ["Community impact", "Clear insight writing"],
    gaps: ["Limited full-stack CRUD evidence."],
    projectIds: ["sustainability-tracker", "creator-analytics", "finance-dashboard"]
  },
  {
    id: "jonah-price",
    name: "Jonah Price",
    avatar: "JP",
    targetRole: "full-stack developer",
    headline: "Early full-stack generalist with promising but uneven project evidence.",
    bio: "Jonah has breadth across product demos but fewer deep implementation receipts.",
    location: "Nashville, TN",
    topSkills: ["React", "Next.js", "Tailwind", "Product thinking"],
    bonusSignals: ["Curious generalist"],
    gaps: ["Limited backend flows.", "No visible testing evidence.", "Few quantified outcomes."],
    projectIds: ["campus-marketplace", "clinic-booking"]
  }
];

export function getProject(id: string) {
  return projects.find((project) => project.id === id) ?? null;
}

export function getCandidate(id: string) {
  return candidates.find((candidate) => candidate.id === id) ?? null;
}

export function getCandidateProjects(candidate: Candidate) {
  return candidate.projectIds.map(getProject).filter((project): project is ProjectEvidence => Boolean(project));
}
