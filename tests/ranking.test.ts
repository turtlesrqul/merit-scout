import { describe, expect, it } from "vitest";
import { FALLBACK_CRITERIA } from "@/lib/jd";
import { calculateCandidateRanking, rankCandidates } from "@/lib/ranking";
import { candidates } from "@/data/seed";

describe("ranking engine", () => {
  it("ranks candidates with bounded category scores", () => {
    const ranked = rankCandidates(FALLBACK_CRITERIA.requiredSkills);
    expect(ranked).toHaveLength(candidates.length);
    expect(ranked[0].overall).toBeGreaterThanOrEqual(ranked[1].overall);

    for (const candidate of ranked) {
      expect(candidate.overall).toBeGreaterThanOrEqual(0);
      expect(candidate.overall).toBeLessThanOrEqual(100);
      for (const value of Object.values(candidate.breakdown)) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(100);
      }
    }
  });

  it("rewards stronger full-stack evidence for the hero JD", () => {
    const ranked = rankCandidates(FALLBACK_CRITERIA.requiredSkills);
    const topIds = ranked.slice(0, 5).map((entry) => entry.candidate.id);
    expect(topIds).toContain("maya-chen");
    expect(topIds).toContain("marcus-brooks");
  });

  it("updates scores when criteria emphasize analytics", () => {
    const analyticsCriteria = [{ name: "Analytics", priority: "high" as const, weight: 95 }];
    const leo = calculateCandidateRanking(candidates.find((candidate) => candidate.id === "leo-martin")!, analyticsCriteria);
    const jonah = calculateCandidateRanking(candidates.find((candidate) => candidate.id === "jonah-price")!, analyticsCriteria);
    expect(leo.overall).toBeGreaterThan(jonah.overall);
  });
});
