import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ShortlistButton } from "@/components/shortlist-button";
import { ProjectPreview } from "@/components/project-preview";
import { ScoreBars } from "@/components/score-bars";
import { FALLBACK_CRITERIA } from "@/lib/jd";
import { calculateCandidateRanking } from "@/lib/ranking";
import { getCandidate, getCandidateProjects } from "@/data/seed";

type CandidatePageProps = {
  params: Promise<{ id: string }>;
};

export default async function CandidatePage({ params }: CandidatePageProps) {
  const { id } = await params;
  const candidate = getCandidate(id);
  if (!candidate) notFound();

  const ranked = calculateCandidateRanking(candidate, FALLBACK_CRITERIA.requiredSkills);
  const candidateProjects = getCandidateProjects(candidate);
  const primaryProject = candidateProjects[0];

  return (
    <AppShell>
      <section className="grid gap-5 xl:grid-cols-[410px_minmax(0,1fr)]">
        <aside className="space-y-4 xl:sticky xl:top-24 xl:self-start">
          <Card className="space-y-4 border-ink-200 shadow-sm">
            <div className="flex gap-3">
              <div className="grid h-14 w-14 place-items-center rounded-md border border-ink-200 bg-ink-950 text-base font-bold text-white">
                {candidate.avatar}
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-ink-950">{candidate.name}</h1>
                <p className="text-sm capitalize text-ink-700">{candidate.targetRole}</p>
                <p className="text-xs text-ink-500">{candidate.location}</p>
              </div>
            </div>
            <p className="text-sm leading-6 text-ink-700">{candidate.bio}</p>
            <div className="flex flex-wrap gap-2">
              {candidate.topSkills.map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
            <div className="rounded-lg border border-ink-100 bg-ink-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-500">Overall match</p>
              <p className="text-4xl font-semibold text-ink-950">{ranked.overall}%</p>
            </div>
            <ScoreBars breakdown={ranked.breakdown} />
            <ShortlistButton candidateId={candidate.id} />
          </Card>

          <Card className="space-y-3 shadow-sm">
            <h2 className="text-lg font-semibold text-ink-950">Recruiter intelligence</h2>
            <div>
              <p className="text-sm font-semibold text-ink-900">Strongest evidence</p>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-ink-700">
                {ranked.strengths.map((strength) => (
                  <li className="border-l-2 border-ink-200 pl-3" key={strength}>{strength}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink-900">Missing evidence</p>
              <ul className="mt-2 space-y-1 text-sm leading-6 text-ink-700">
                {ranked.gaps.map((gap) => (
                  <li className="border-l-2 border-ink-200 pl-3" key={gap}>{gap}</li>
                ))}
              </ul>
            </div>
          </Card>
        </aside>

        <div className="space-y-5">
          {primaryProject ? <ProjectPreview project={primaryProject} /> : null}
          <div className="grid gap-4 lg:grid-cols-2">
            {candidateProjects.map((project) => (
              <Card className="space-y-3 shadow-sm" key={project.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-ink-950">{project.title}</h2>
                    <p className="text-sm leading-6 text-ink-700">{project.summary}</p>
                  </div>
                  <Badge>{project.deploymentStatus}</Badge>
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-900">Candidate contribution</p>
                  <ul className="mt-2 space-y-1 text-sm leading-6 text-ink-700">
                    {project.candidateContribution.map((item) => (
                      <li className="border-l-2 border-ink-200 pl-3" key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.evidenceTags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
