import { describe, expect, it } from "vitest";
import { fallbackCriteria, sanitizeExtractedCriteria } from "@/lib/jd";

describe("JD fallback", () => {
  it("returns deterministic full-stack criteria for invalid extraction", () => {
    const criteria = sanitizeExtractedCriteria(null, "bad response");
    expect(criteria.source).toBe("fallback");
    expect(criteria.role).toBe("Full-Stack Developer");
    expect(criteria.requiredSkills.map((skill) => skill.name)).toContain("React");
  });

  it("sanitizes valid OpenAI-shaped criteria", () => {
    const criteria = sanitizeExtractedCriteria({
      role: "Data Analyst",
      seniority: "Junior",
      requiredSkills: [{ name: "SQL", priority: "high", weight: 88 }],
      preferredSignals: ["Dashboard evidence"],
      niceToHave: ["dbt"]
    });
    expect(criteria.source).toBe("openai");
    expect(criteria.requiredSkills[0]).toEqual({ name: "SQL", priority: "high", weight: 88 });
  });

  it("stores a fallback reason", () => {
    expect(fallbackCriteria("missing key").fallbackReason).toBe("missing key");
  });
});
