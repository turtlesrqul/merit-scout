import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShortlistButton } from "@/components/shortlist-button";
import { candidates, getCandidateProjects } from "@/data/seed";

export default function TalentPage() {
  return (
    <AppShell>
      <section className="space-y-5">
        <Card className="space-y-2 border-sun-200 bg-gradient-to-r from-sun-50 to-white">
          <h1 className="text-2xl font-semibold text-ink-950">Talent</h1>
          <p className="text-sm leading-6 text-ink-700">Browse seeded candidates by role, skills, and strongest visible work.</p>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {candidates.map((candidate) => {
            const strongestProject = getCandidateProjects(candidate)[0];
            return (
              <Card className="space-y-4" key={candidate.id}>
                <div className="flex gap-3">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-sun-200 bg-sun-100 text-sm font-bold text-ink-950">
                    {candidate.avatar}
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-ink-950">{candidate.name}</h2>
                    <p className="text-sm capitalize text-ink-700">{candidate.targetRole}</p>
                  </div>
                </div>
                <p className="text-sm leading-6 text-ink-700">{candidate.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {candidate.topSkills.slice(0, 5).map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                  ))}
                </div>
                {strongestProject ? (
                  <div className="rounded-xl border border-ink-100 bg-ink-50 p-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-500">Strongest project</p>
                    <p className="mt-1 text-sm font-semibold text-ink-900">{strongestProject.title}</p>
                    <p className="mt-1 text-xs leading-5 text-ink-600">{strongestProject.featuresBuilt[0]}</p>
                  </div>
                ) : null}
                <div className="flex flex-wrap gap-2 border-t border-ink-100 pt-3">
                  <Link href={`/candidates/${candidate.id}`}>
                    <Button variant="secondary">Open profile</Button>
                  </Link>
                  <ShortlistButton candidateId={candidate.id} />
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </AppShell>
  );
}
