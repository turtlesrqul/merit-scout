import type { ShortlistEntry } from "@/lib/types";

export const SHORTLIST_STORAGE_KEY = "merit-scout-shortlist-v1";

export function addToShortlist(entries: ShortlistEntry[], candidateId: string, now = new Date().toISOString()) {
  if (entries.some((entry) => entry.candidateId === candidateId)) {
    return entries;
  }
  return [...entries, { candidateId, savedAt: now }];
}

export function removeFromShortlist(entries: ShortlistEntry[], candidateId: string) {
  return entries.filter((entry) => entry.candidateId !== candidateId);
}

export function parseShortlist(value: string | null): ShortlistEntry[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((entry): entry is ShortlistEntry => {
      return Boolean(
        entry &&
          typeof entry === "object" &&
          typeof (entry as ShortlistEntry).candidateId === "string" &&
          typeof (entry as ShortlistEntry).savedAt === "string"
      );
    });
  } catch {
    return [];
  }
}

export function createResetState() {
  return {
    shortlist: [] as ShortlistEntry[],
    selectedProjectId: "campus-marketplace",
    fallbackIndicator: null as string | null
  };
}
