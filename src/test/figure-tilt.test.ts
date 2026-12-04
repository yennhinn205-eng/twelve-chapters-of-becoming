import { describe, expect, it } from "vitest";
import { figureTilt } from "@/lib/figure-tilt";

describe("Figure pointer tilt", () => {
  it("limits rotation to five degrees even beyond the card edges", () => {
    expect(figureTilt(1000, -1000, 400, 400)).toEqual({ rotateX: 5, rotateY: 5 });
    expect(figureTilt(-1000, 1000, 400, 400)).toEqual({ rotateX: -5, rotateY: -5 });
  });
  it("returns to a flat rotation at the card center", () => {
    const tilt = figureTilt(200, 200, 400, 400);
    expect(Math.abs(tilt.rotateX)).toBe(0);
    expect(Math.abs(tilt.rotateY)).toBe(0);
  });
});
