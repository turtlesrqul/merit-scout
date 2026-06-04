"use client";

import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { addToShortlist, parseShortlist, removeFromShortlist, SHORTLIST_STORAGE_KEY } from "@/lib/shortlist";
import { Button } from "@/components/ui/button";

export function ShortlistButton({ candidateId }: { candidateId: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => {
      const entries = parseShortlist(window.localStorage.getItem(SHORTLIST_STORAGE_KEY));
      setSaved(entries.some((entry) => entry.candidateId === candidateId));
    };
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [candidateId]);

  const toggle = () => {
    const entries = parseShortlist(window.localStorage.getItem(SHORTLIST_STORAGE_KEY));
    const next = saved ? removeFromShortlist(entries, candidateId) : addToShortlist(entries, candidateId);
    window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(next));
    setSaved(!saved);
  };

  return (
    <Button onClick={toggle} type="button" variant={saved ? "secondary" : "primary"}>
      {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
      {saved ? "Saved" : "Save candidate"}
    </Button>
  );
}
