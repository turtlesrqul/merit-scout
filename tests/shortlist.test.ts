import { describe, expect, it } from "vitest";
import { addToShortlist, createResetState, parseShortlist, removeFromShortlist } from "@/lib/shortlist";

describe("shortlist helpers", () => {
  it("adds candidates without duplicates", () => {
    const first = addToShortlist([], "maya-chen", "2026-06-04T00:00:00.000Z");
    const second = addToShortlist(first, "maya-chen", "2026-06-05T00:00:00.000Z");
    expect(second).toHaveLength(1);
  });

  it("removes candidates", () => {
    const entries = addToShortlist([], "maya-chen", "2026-06-04T00:00:00.000Z");
    expect(removeFromShortlist(entries, "maya-chen")).toEqual([]);
  });

  it("parses invalid storage safely", () => {
    expect(parseShortlist("not json")).toEqual([]);
    expect(parseShortlist(JSON.stringify([{ candidateId: "x", savedAt: "now" }]))).toHaveLength(1);
  });

  it("resets demo state", () => {
    const state = createResetState();
    expect(state.shortlist).toEqual([]);
    expect(state.selectedProjectId).toBe("campus-marketplace");
  });
});
