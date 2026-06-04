import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Candidate, ProjectEvidence } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function ProjectCard({ project, candidate }: { project: ProjectEvidence; candidate?: Candidate }) {
  return (
    <Card className="space-y-4 border-ink-100">
      <div className="overflow-hidden rounded-xl border border-ink-100 bg-ink-50">
        <div className="preview-grid flex aspect-video items-center justify-center bg-gradient-to-br from-sun-50 to-white p-5">
          <div className="w-full rounded-xl border border-ink-100 bg-white/92 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-500">{project.previewMode.replaceAll("-", " ")}</p>
            <h3 className="mt-2 text-xl font-semibold leading-tight text-ink-950">{project.title}</h3>
            <div className="mt-4 grid gap-2">
              {project.featuresBuilt.slice(0, 3).map((feature) => (
                <span className="rounded-lg bg-ink-50 px-3 py-2 text-sm text-ink-700" key={feature}>
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge>{project.deploymentStatus}</Badge>
        {candidate ? <p className="text-xs font-medium text-ink-500">{candidate.name}</p> : null}
      </div>

      <div className="space-y-2">
        <h3 className="text-[1.25rem] font-semibold leading-tight text-ink-950">{project.title}</h3>
        <p className="text-sm text-ink-700">
          <span className="font-semibold text-ink-900">What was built:</span> {project.summary}
        </p>
        <p className="text-sm text-ink-700">
          <span className="font-semibold text-ink-900">Impact:</span> {project.outcomes[0]}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.evidenceTags.slice(0, 6).map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-ink-100 pt-3">
        {candidate ? (
          <Link href={`/candidates/${candidate.id}`}>
            <Button variant="secondary">
              Open builder
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </Link>
        ) : null}
      </div>
    </Card>
  );
}
