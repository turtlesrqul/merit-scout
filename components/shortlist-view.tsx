"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BookmarkX } from "lucide-react";
import { candidates, getCandidateProjects } from "@/data/seed";
import { rankCandidates } from "@/lib/ranking";
import { FALLBACK_CRITERIA } from "@/lib/jd";
import { parseShortlist, removeFromShortlist, SHORTLIST_STORAGE_KEY } from "@/lib/shortlist";
import type { ShortlistEntry } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScoreBars } from "@/components/score-bars";

export function ShortlistView() {
  const [entries, setEntries] = useState<ShortlistEntry[]>([]);
  const ranked = useMemo(() => rankCandidates(FALLBACK_CRITERIA.requiredSkills), []);

  useEffect(() => {
    const load = () => setEntries(parseShortlist(window.localStorage.getItem(SHORTLIST_STORAGE_KEY)));
    load();
    window.addEventListener("storage", load);
    window.addEventListener("merit-scout-reset", load);
    return () => {
      window.removeEventListener("storage", load);
      window.removeEventListener("merit-scout-reset", load);
    };
  }, []);

  const remove = (candidateId: string) => {
    const next = removeFromShortlist(entries, candidateId);
    window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(next));
    setEntries(next);
  };

  const savedCandidates = entries
    .map((entry) => ({
      entry,
      candidate: candidates.find((candidate) => candidate.id === entry.candidateId),
      ranked: ranked.find((candidate) => candidate.candidate.id === entry.candidateId)
    }))
    .filter((entry) => entry.candidate && entry.ranked);

  if (savedCandidates.length === 0) {
    return (
      <Card className="space-y-4 border-dashed shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-500">Empty shortlist</p>
        <h2 className="text-xl font-semibold text-ink-950">No saved candidates yet.</h2>
        <p className="text-sm leading-6 text-ink-700">Run the sample search or browse Talent to save promising builders.</p>
        <Link href="/scout">
          <Button>Open Scout</Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {savedCandidates.map(({ entry, candidate, ranked: rankedCandidate }) => {
        const strongestProject = candidate ? getCandidateProjects(candidate)[0] : null;
        if (!candidate || !rankedCandidate) return null;
        return (
          <Card className="space-y-4 shadow-sm" key={entry.candidateId}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-500">Saved {new Date(entry.savedAt).toLocaleDateString()}</p>
                <h2 className="text-xl font-semibold text-ink-950">{candidate.name}</h2>
                <p className="text-sm capitalize text-ink-700">{candidate.targetRole}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-500">Overall score</p>
                <p className="text-3xl font-semibold text-ink-950">{rankedCandidate.overall}%</p>
              </div>
            </div>
            <ScoreBars breakdown={rankedCandidate.breakdown} />
            <div className="rounded-lg border border-ink-100 bg-ink-50 p-3">
              <p className="text-sm font-semibold text-ink-900">Strongest evidence</p>
              <p className="mt-1 text-sm leading-6 text-ink-700">{rankedCandidate.strengths[0]}</p>
              {strongestProject ? <p className="mt-1 text-xs text-ink-500">Strongest project: {strongestProject.title}</p> : null}
            </div>
            <div className="flex flex-wrap gap-2 border-t border-ink-100 pt-3">
              <Link href={`/candidates/${candidate.id}`}>
                <Button variant="secondary">Reopen profile</Button>
              </Link>
              {strongestProject ? (
                <Link href="/projects">
                  <Button variant="ghost">Reopen project evidence</Button>
                </Link>
              ) : null}
              <Button onClick={() => remove(candidate.id)} type="button" variant="danger">
                <BookmarkX className="h-4 w-4" />
                Remove
              </Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
