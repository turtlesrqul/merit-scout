import Link from "next/link";
import { ArrowRight, Eye, SearchCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProjectPreview } from "@/components/project-preview";
import { projects } from "@/data/seed";

const pillars = [
  { title: "Discover before they apply", body: "Scout overlooked talent proactively.", Icon: SearchCheck },
  { title: "Ranked by real evidence", body: "Match candidates using their actual work.", Icon: Sparkles },
  { title: "See what they can do", body: "Open interactive project previews, not just resumes.", Icon: Eye }
];

export default function LandingPage() {
  const heroProject = projects.find((project) => project.id === "campus-marketplace") ?? projects[0];

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1240px] px-4 py-6 sm:px-5">
      <header className="flex items-center gap-3 py-3">
        <Link className="flex items-center gap-2.5" href="/">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-sun-500 bg-sun-400 text-lg font-semibold text-ink-950 shadow-sm">M</span>
          <span className="text-lg font-semibold tracking-tight text-ink-950">Merit Scout</span>
        </Link>
        <div className="ml-auto flex gap-2">
          <Link href="/projects" className="hidden text-sm font-semibold text-ink-800 hover:underline sm:inline-flex">Projects</Link>
          <Link href="/scout">
            <Button>Try Merit Scout</Button>
          </Link>
        </div>
      </header>

      <section className="grid min-h-[calc(100vh-88px)] items-center gap-8 py-8 lg:grid-cols-[0.86fr_1.14fr]">
        <div className="space-y-7">
          <div className="space-y-5">
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] text-ink-950 sm:text-6xl">
              Scout talent through proof of ability.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-ink-700">
              Upload a job description. Merit Scout finds the best-fit builders and shows the projects that prove it.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/scout">
              <Button className="px-6 py-3 text-base">
                Try Merit Scout
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/scout">
              <Button className="px-6 py-3 text-base" variant="secondary">View sample search</Button>
            </Link>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {pillars.map(({ title, body, Icon }) => (
              <Card className="space-y-3 p-4" key={title}>
                <Icon className="h-5 w-5 text-sun-600" />
                <h2 className="text-sm font-semibold text-ink-950">{title}</h2>
                <p className="text-sm leading-6 text-ink-700">{body}</p>
              </Card>
            ))}
          </div>
          <p className="text-xl font-semibold text-ink-950">Find builders, not keywords.</p>
        </div>

        <div className="space-y-4">
          <Card className="space-y-4 border-sun-200">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-500">Sample search</p>
                <h2 className="text-xl font-semibold text-ink-950">Full-Stack Developer</h2>
              </div>
              <Badge>89% top fit</Badge>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {["React", "Backend APIs", "Database"].map((item) => (
                <span className="rounded-lg border border-ink-100 bg-ink-50 px-3 py-2 text-sm font-semibold text-ink-800" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </Card>
          <ProjectPreview project={heroProject} compact />
        </div>
      </section>
    </main>
  );
}
