import { describe, expect, it } from "vitest";
import { FALLBACK_CRITERIA } from "@/lib/jd";
import { calculateCandidateRanking } from "@/lib/ranking";
import { candidates } from "@/data/seed";

describe("explanation grounding", () => {
  it("cites specific project titles in strengths", () => {
    const maya = candidates.find((candidate) => candidate.id === "maya-chen")!;
    const ranked = calculateCandidateRanking(maya, FALLBACK_CRITERIA.requiredSkills);
    expect(ranked.strengths.join(" ")).toMatch(/Campus Marketplace|Inventory System|AI Study Planner/);
  });

  it("includes candidate gaps", () => {
    const jonah = candidates.find((candidate) => candidate.id === "jonah-price")!;
    const ranked = calculateCandidateRanking(jonah, FALLBACK_CRITERIA.requiredSkills);
    expect(ranked.gaps.length).toBeGreaterThan(0);
  });
});
