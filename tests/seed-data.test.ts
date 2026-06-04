import { describe, expect, it } from "vitest";
import { candidates, projects } from "@/data/seed";

describe("seed data integrity", () => {
  it("has enough candidates and interactive projects", () => {
    expect(candidates.length).toBeGreaterThanOrEqual(15);
    expect(projects.length).toBeGreaterThanOrEqual(6);
    expect(projects.filter((project) => project.previewMode === "local-interactive-demo").length).toBeGreaterThanOrEqual(6);
  });

  it("links every candidate project to a real project", () => {
    const projectIds = new Set(projects.map((project) => project.id));
    for (const candidate of candidates) {
      expect(candidate.projectIds.length).toBeGreaterThanOrEqual(2);
      for (const projectId of candidate.projectIds) {
        expect(projectIds.has(projectId)).toBe(true);
      }
    }
  });

  it("keeps evidence structured enough for explanations", () => {
    for (const project of projects) {
      expect(project.featuresBuilt.length).toBeGreaterThan(0);
      expect(project.candidateContribution.length).toBeGreaterThan(0);
      expect(project.limitations.length).toBeGreaterThan(0);
    }
  });
});
