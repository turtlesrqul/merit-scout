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
          <span className="grid h-9 w-9 place-items-center rounded-md border border-ink-900 bg-ink-950 text-lg font-semibold text-white shadow-sm">M</span>
          <span className="text-lg font-semibold tracking-tight text-ink-950">MeritScout</span>
        </Link>
        <div className="ml-auto flex gap-2">
          <Link href="/projects" className="hidden text-sm font-semibold text-ink-800 hover:underline sm:inline-flex">Projects</Link>
          <Link href="/scout">
            <Button>Try MeritScout</Button>
          </Link>
        </div>
      </header>

      <section className="grid min-h-[calc(100vh-88px)] items-center gap-10 py-8 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="space-y-8">
          <div className="space-y-5">
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] text-ink-950 sm:text-6xl">
              Find builders with proof of ability.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-ink-700">
              MeritScout turns a hiring brief into ranked candidates and the project evidence that makes each match credible.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/scout">
              <Button className="px-6 py-3 text-base">
                Try MeritScout
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/scout">
              <Button className="px-6 py-3 text-base" variant="secondary">View sample search</Button>
            </Link>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {pillars.map(({ title, body, Icon }) => (
              <Card className="space-y-3 border-ink-100 bg-white/80 p-4 shadow-sm" key={title}>
                <Icon className="h-5 w-5 text-ink-800" />
                <h2 className="text-sm font-semibold text-ink-950">{title}</h2>
                <p className="text-sm leading-6 text-ink-700">{body}</p>
              </Card>
            ))}
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-500">Built for recruiter review, not keyword matching.</p>
        </div>

        <div className="space-y-4">
          <Card className="space-y-4 border-ink-200 bg-white">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-500">Sample search</p>
                <h2 className="text-xl font-semibold text-ink-950">Full-Stack Developer</h2>
              </div>
              <Badge className="border-mint-600/20 bg-mint-50 text-mint-700">89% top fit</Badge>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {["React", "Backend APIs", "Database"].map((item) => (
                <span className="rounded-md border border-ink-100 bg-ink-50 px-3 py-2 text-sm font-semibold text-ink-800" key={item}>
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
