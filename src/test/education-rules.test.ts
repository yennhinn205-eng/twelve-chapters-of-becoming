import { describe, expect, it } from "vitest";
import { clusters, foundationCourse, frameworkStructure, lifeGroups } from "@/lib/site-content";
describe("Confirmed educational rules", () => {
  it("has eight Life Skills competency groups", () => {
    expect(lifeGroups).toHaveLength(8);
    expect(frameworkStructure.lifeGroups).toBe(8);
  });
  it("organizes Human Development into four clusters", () => {
    expect(clusters).toHaveLength(4);
    expect(frameworkStructure.clusters).toBe(4);
  });
  it("organizes Human Development into nine domains", () => {
    expect(clusters.reduce((total, cluster) => total + cluster.domains.length, 0)).toBe(9);
    expect(frameworkStructure.domains).toBe(9);
  });
  it("retains 36 sub-competencies as a working draft", () => {
    expect(frameworkStructure.subCompetencies).toBe(36);
    expect(frameworkStructure.status).toBe("working-draft");
  });
  it("does not open registration for the proposed foundation course", () => {
    expect(foundationCourse.status).toBe("proposed");
    expect(foundationCourse.registrationOpen).toBe(false);
  });
});
