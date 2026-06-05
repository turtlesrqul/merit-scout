"use client";

import { ChangeEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FileUp, Plus, RotateCcw, Sparkles, Trash2 } from "lucide-react";
import { SAMPLE_FULL_STACK_JD, FALLBACK_CRITERIA } from "@/lib/jd";
import { rankCandidates } from "@/lib/ranking";
import type { ExtractedCriteria, ExtractedCriterion, Priority } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea, Input } from "@/components/ui/input";
import { ScoreBars } from "@/components/score-bars";
import { ProjectPreview } from "@/components/project-preview";
import { ShortlistButton } from "@/components/shortlist-button";
import { SHORTLIST_STORAGE_KEY } from "@/lib/shortlist";

const loadingMessages = [
  "Understanding hiring brief",
  "Searching project evidence",
  "Ranking candidates",
  "Preparing shortlist"
];

function priorityWeight(priority: Priority) {
  if (priority === "high") return 85;
  if (priority === "medium") return 55;
  return 25;
}

function priorityFromWeight(weight: number): Priority {
  if (weight >= 75) return "high";
  if (weight >= 40) return "medium";
  return "nice-to-have";
}

function FallbackNotice({ criteria }: { criteria: ExtractedCriteria }) {
  if (criteria.source !== "fallback") return null;
  return (
    <div className="rounded-md border border-ink-200 bg-ink-50 px-3 py-2 text-xs font-medium text-ink-700">
      Fallback mode active: {criteria.fallbackReason ?? "using deterministic criteria"}.
    </div>
  );
}

export function ScoutWorkspace() {
  const [jdText, setJdText] = useState(SAMPLE_FULL_STACK_JD);
  const [criteria, setCriteria] = useState<ExtractedCriteria>(FALLBACK_CRITERIA);
  const [criteriaDraft, setCriteriaDraft] = useState<ExtractedCriterion[]>(FALLBACK_CRITERIA.requiredSkills);
  const [selectedProjectId, setSelectedProjectId] = useState("campus-marketplace");
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasExtractionResult, setHasExtractionResult] = useState(false);

  useEffect(() => {
    const reset = () => {
      setJdText(SAMPLE_FULL_STACK_JD);
      setCriteria(FALLBACK_CRITERIA);
      setCriteriaDraft(FALLBACK_CRITERIA.requiredSkills);
      setSelectedProjectId("campus-marketplace");
      setHasExtractionResult(false);
      window.localStorage.removeItem(SHORTLIST_STORAGE_KEY);
    };
    window.addEventListener("merit-scout-reset", reset);
    return () => window.removeEventListener("merit-scout-reset", reset);
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    const timer = window.setInterval(() => setMessageIndex((index) => (index + 1) % loadingMessages.length), 700);
    return () => window.clearInterval(timer);
  }, [isLoading]);

  const ranked = useMemo(() => rankCandidates(criteriaDraft), [criteriaDraft]);
  const selectedProject =
    ranked.flatMap((entry) => entry.projects).find((project) => project.id === selectedProjectId) ??
    ranked[0]?.projects[0] ??
    null;

  const runExtraction = (file?: File) => {
    setError(null);
    setIsLoading(true);
    setHasExtractionResult(false);
    void (async () => {
      try {
        const response = file
          ? await submitFile(file)
          : await fetch("/api/extract-jd", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ text: jdText })
            });
        const payload = (await response.json()) as ExtractedCriteria | { error?: string };
        if (!response.ok && "error" in payload) throw new Error(payload.error ?? "Extraction failed.");
        const nextCriteria = payload as ExtractedCriteria;
        setCriteria(nextCriteria);
        setCriteriaDraft(nextCriteria.requiredSkills);
        setHasExtractionResult(true);
      } catch (reason) {
        setError(reason instanceof Error ? reason.message : "Could not extract the job description.");
        setCriteria({ ...FALLBACK_CRITERIA, fallbackReason: "Client request failed." });
        setCriteriaDraft(FALLBACK_CRITERIA.requiredSkills);
        setHasExtractionResult(true);
      } finally {
        setIsLoading(false);
      }
    })();
  };

  const submitFile = async (file: File) => {
    const form = new FormData();
    form.append("file", file);
    form.append("text", jdText);
    return fetch("/api/extract-jd", { method: "POST", body: form });
  };

  const updateCriterion = (index: number, patch: Partial<ExtractedCriterion>) => {
    setCriteriaDraft((current) =>
      current.map((criterion, criterionIndex) => {
        if (criterionIndex !== index) return criterion;
        const weight = patch.weight ?? criterion.weight;
        return {
          ...criterion,
          ...patch,
          weight,
          priority: patch.priority ?? (patch.weight === undefined ? criterion.priority : priorityFromWeight(weight))
        };
      })
    );
  };

  const addCriterion = () => {
    setCriteriaDraft((current) => [...current, { name: "New signal", priority: "medium", weight: 50 }]);
  };

  const removeCriterion = (index: number) => {
    setCriteriaDraft((current) => current.filter((_, criterionIndex) => criterionIndex !== index));
  };

  const resetDemo = () => window.dispatchEvent(new Event("merit-scout-reset"));

  return (
    <div className="space-y-6">
      <section className="grid gap-5 lg:grid-cols-[380px_1fr]">
        <Card className="space-y-5 border-ink-200">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-500">Scout command</p>
            <h1 className="text-2xl font-semibold text-ink-950">Scout by hiring brief</h1>
            <p className="text-sm leading-6 text-ink-700">
              Paste or upload a JD. MeritScout extracts criteria, ranks seeded builders, and cites the projects that prove the match.
            </p>
          </div>

          <Textarea aria-label="Job description" onChange={(event) => setJdText(event.target.value)} value={jdText} />

          <div className="grid gap-2 sm:grid-cols-2">
            <Button className="sm:col-span-2" disabled={isLoading} onClick={() => runExtraction()} type="button">
              <Sparkles className="h-4 w-4" />
              Run sample search
            </Button>
            <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-900 transition hover:border-ink-300 hover:bg-ink-50">
              <FileUp className="h-4 w-4" />
              Upload JD
              <input
                accept=".pdf,.docx,.txt,.md"
                className="sr-only"
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  const file = event.target.files?.[0];
                  if (file) runExtraction(file);
                  event.target.value = "";
                }}
                type="file"
              />
            </label>
            <Button onClick={() => setJdText("")} type="button" variant="secondary">
              Paste your own JD
            </Button>
            <Button onClick={resetDemo} type="button" variant="ghost">
              <RotateCcw className="h-4 w-4" />
              Reset Demo
            </Button>
          </div>
          {isLoading ? (
            <div className="rounded-md border border-ink-200 bg-ink-50 px-3 py-2 text-sm font-semibold text-ink-800">
              {loadingMessages[messageIndex]}...
            </div>
          ) : null}
          {error ? <p className="rounded-md border border-coral-500/20 bg-coral-50 px-3 py-2 text-sm text-coral-500">{error}</p> : null}
          {hasExtractionResult ? <FallbackNotice criteria={criteria} /> : null}
        </Card>

        <Card className="space-y-4 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-500">Extracted criteria</p>
              <h2 className="text-xl font-semibold text-ink-950">
                {criteria.role} <span className="text-ink-500">/ {criteria.seniority}</span>
              </h2>
            </div>
            <Button onClick={() => setAdvancedOpen((open) => !open)} type="button" variant="secondary">
              {advancedOpen ? "Hide sliders" : "Advanced weights"}
            </Button>
          </div>

          <div className="space-y-3">
            {criteriaDraft.map((criterion, index) => (
              <div className="grid gap-2 rounded-lg border border-ink-100 bg-ink-50 p-3 md:grid-cols-[1fr_132px_auto]" key={`${criterion.name}-${index}`}>
                <Input
                  aria-label={`Criterion ${index + 1}`}
                  onChange={(event) => updateCriterion(index, { name: event.target.value })}
                  value={criterion.name}
                />
                <select
                  className="rounded-md border border-ink-200 bg-white px-3 py-2 text-sm font-medium text-ink-800 outline-none focus:border-ink-500 focus:ring-4 focus:ring-ink-100"
                  onChange={(event) => updateCriterion(index, { priority: event.target.value as Priority, weight: priorityWeight(event.target.value as Priority) })}
                  value={criterion.priority}
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="nice-to-have">Nice-to-have</option>
                </select>
                <Button aria-label="Remove criterion" onClick={() => removeCriterion(index)} type="button" variant="ghost">
                  <Trash2 className="h-4 w-4" />
                </Button>
                {advancedOpen ? (
                  <div className="md:col-span-3 grid grid-cols-[1fr_44px] items-center gap-3">
                    <input
                      max={100}
                      min={0}
                      onChange={(event) => updateCriterion(index, { weight: Number(event.target.value) })}
                      type="range"
                      value={criterion.weight}
                    />
                    <span className="text-right text-sm font-semibold text-ink-900">{criterion.weight}</span>
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button onClick={addCriterion} type="button" variant="secondary">
              <Plus className="h-4 w-4" />
              Add criterion
            </Button>
            <Button onClick={() => setCriteriaDraft([...criteriaDraft])} type="button">
              Rerun ranking
            </Button>
          </div>
        </Card>
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className="space-y-4">
          {ranked.slice(0, 8).map((entry, index) => (
            <Card className="space-y-4 shadow-sm" key={entry.candidate.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex gap-3">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-ink-200 bg-ink-950 text-sm font-bold text-white">
                    {entry.candidate.avatar}
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-500">Rank #{index + 1}</p>
                    <h3 className="text-xl font-semibold text-ink-950">{entry.candidate.name}</h3>
                    <p className="text-sm text-ink-700">{entry.candidate.headline}</p>
                  </div>
                </div>
                <div className="rounded-lg border border-ink-100 bg-ink-50 px-4 py-3 text-right">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-500">Overall Fit</p>
                  <p className="text-3xl font-semibold text-ink-950">{entry.overall}%</p>
                </div>
              </div>

              <div className="rounded-lg border border-ink-100 bg-ink-50 p-3">
                <ScoreBars breakdown={entry.breakdown} />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-ink-100 bg-white p-3">
                  <p className="text-sm font-semibold text-ink-900">Why this candidate ranks highly</p>
                  <ul className="mt-2 space-y-1 text-sm leading-6 text-ink-700">
                    {entry.strengths.map((strength) => (
                      <li className="border-l-2 border-ink-200 pl-3" key={strength}>{strength}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-ink-100 bg-white p-3">
                  <p className="text-sm font-semibold text-ink-900">Why not higher</p>
                  <ul className="mt-2 space-y-1 text-sm leading-6 text-ink-700">
                    {entry.gaps.slice(0, 3).map((gap) => (
                      <li className="border-l-2 border-ink-200 pl-3" key={gap}>{gap}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-ink-100 pt-3">
                {entry.projects.slice(0, 3).map((project) => (
                  <Button className="px-3 py-1.5 text-xs" key={project.id} onClick={() => setSelectedProjectId(project.id)} type="button" variant={selectedProjectId === project.id ? "primary" : "secondary"}>
                    {project.title}
                  </Button>
                ))}
                <Link href={`/candidates/${entry.candidate.id}`}>
                  <Button className="px-3 py-1.5 text-xs" type="button" variant="ghost">Open profile</Button>
                </Link>
                <ShortlistButton candidateId={entry.candidate.id} />
              </div>
            </Card>
          ))}
        </div>

        <aside className="space-y-4 xl:sticky xl:top-24 xl:self-start">
          <Card className="space-y-3 border-ink-200 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-500">Project proof</p>
            <h2 className="text-xl font-semibold text-ink-950">The projects prove it.</h2>
            <p className="text-sm leading-6 text-ink-700">
              Select a candidate project to inspect a local interactive preview, fallback evidence, and contribution details.
            </p>
            <div className="flex flex-wrap gap-2">
              {criteriaDraft.map((criterion) => (
                <Badge className="bg-white" key={criterion.name}>{criterion.name}</Badge>
              ))}
            </div>
          </Card>
          {selectedProject ? <ProjectPreview project={selectedProject} compact /> : null}
        </aside>
      </section>
    </div>
  );
}
