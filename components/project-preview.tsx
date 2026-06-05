"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import type { ProjectEvidence } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const statesByProject: Record<string, string[]> = {
  "campus-marketplace": ["Listings", "Seller", "Saved"],
  "finance-dashboard": ["Overview", "Budgets", "Alerts"],
  "volunteer-coordination": ["Board", "Roster", "Check-ins"],
  "ai-study-planner": ["Topics", "Plan", "Progress"],
  "clinic-booking": ["Providers", "Slots", "Confirm"],
  "sustainability-tracker": ["Habits", "Impact", "Challenges"],
  "creator-analytics": ["Overview", "Compare", "Experiments"],
  "inventory-system": ["Stock", "Reorders", "Audit"]
};

function palette(projectId: string) {
  if (projectId.includes("finance")) return "from-mint-50 to-white";
  if (projectId.includes("clinic")) return "from-sky-50 to-white";
  if (projectId.includes("creator")) return "from-coral-50 to-white";
  if (projectId.includes("inventory")) return "from-slate-100 to-white";
  if (projectId.includes("study")) return "from-blue-50 to-white";
  if (projectId.includes("sustainability")) return "from-emerald-50 to-white";
  return "from-white to-ink-50";
}

export function ProjectPreview({ project, compact = false }: { project: ProjectEvidence; compact?: boolean }) {
  const states = statesByProject[project.id] ?? ["Preview", "Details", "Evidence"];
  const [active, setActive] = useState(states[0]);
  const primaryFeatures = project.featuresBuilt.slice(0, 4);
  const interactions = project.userFacingInteractions.slice(0, 3);

  return (
    <div className={cn("overflow-hidden rounded-lg border border-ink-100 bg-white shadow-sm", compact ? "min-h-72" : "min-h-[420px]")}>
      <div className={cn("border-b border-ink-100 bg-gradient-to-br p-4", palette(project.id))}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-500">{project.deploymentStatus} evidence</p>
            <h3 className="mt-1 text-xl font-semibold text-ink-950">{project.title}</h3>
          </div>
          <Badge className="bg-white text-ink-800">{active}</Badge>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-lg border border-ink-100 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-ink-900">{active} workspace</p>
              <span className="rounded-full bg-mint-50 px-2 py-1 text-xs font-semibold text-mint-700">Interactive proof</span>
            </div>
            <div className="mt-4 space-y-3">
              {primaryFeatures.map((feature, index) => (
                <button
                  className="flex w-full items-center justify-between rounded-md border border-ink-100 bg-ink-50 px-3 py-2 text-left text-sm text-ink-800 transition hover:border-ink-300 hover:bg-white"
                  key={feature}
                  type="button"
                >
                  <span>{feature}</span>
                  <span className="text-xs font-semibold text-ink-500">{index + 1}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-ink-900 bg-ink-950 p-4 text-white shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-300">Evidence feed</p>
            <div className="mt-3 space-y-2">
              {interactions.map((interaction) => (
                <div className="rounded-md border border-white/10 bg-white/8 p-3 text-sm" key={interaction}>
                  {interaction}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-4">
        <div className="flex flex-wrap gap-2">
          {states.map((state) => (
            <Button
              className="px-3 py-1.5 text-xs"
              key={state}
              onClick={() => setActive(state)}
              type="button"
              variant={active === state ? "primary" : "secondary"}
            >
              {state}
            </Button>
          ))}
        </div>

        <p className="text-sm leading-6 text-ink-700">{project.summary}</p>

        <div className="flex flex-wrap gap-2">
          {project.stack.slice(0, 6).map((item) => (
            <Badge className="bg-white" key={item}>{item}</Badge>
          ))}
        </div>

        {project.externalUrl ? (
          <a href={project.externalUrl} rel="noreferrer" target="_blank">
            <Button variant="secondary">
              <ExternalLink className="h-4 w-4" />
              Open Live Project
            </Button>
          </a>
        ) : null}
      </div>
    </div>
  );
}
