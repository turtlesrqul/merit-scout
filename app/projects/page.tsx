import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { ProjectCard } from "@/components/project-card";
import { candidates, projects } from "@/data/seed";

export default function ProjectsPage() {
  return (
    <AppShell>
      <section className="space-y-5">
        <Card className="space-y-2 border-ink-200 bg-white shadow-sm">
          <h1 className="text-2xl font-semibold text-ink-950">Projects</h1>
          <p className="text-sm leading-6 text-ink-700">Evidence-first project records for evaluating what candidates have shipped.</p>
        </Card>
        <div className="grid gap-4 lg:grid-cols-2">
          {projects.map((project) => {
            const owner = candidates.find((candidate) => candidate.projectIds.includes(project.id));
            return <ProjectCard candidate={owner} key={project.id} project={project} />;
          })}
        </div>
      </section>
    </AppShell>
  );
}
