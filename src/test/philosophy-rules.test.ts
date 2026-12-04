import { describe, expect, it } from "vitest";
import { philosophyPillars, philosophyPrinciples } from "@/lib/philosophy-experience-content";

describe("Supplied philosophy structure", () => {
  it("contains three distinct ecosystem pillars", () => {
    expect(philosophyPillars).toHaveLength(3);
    expect(new Set(philosophyPillars.map((pillar) => pillar.id)).size).toBe(3);
  });
  it("contains five distinct core principles", () => {
    expect(philosophyPrinciples).toHaveLength(5);
    expect(new Set(philosophyPrinciples.map((principle) => principle.number)).size).toBe(5);
  });
});