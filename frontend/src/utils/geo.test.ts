import { describe, expect, it } from "vitest";
import { haversineDistance, sampleRoute } from "./geo";

describe("haversineDistance", () => {
  it("returns zero for the same coordinate", () => {
    expect(haversineDistance({ latitude: -6.9667, longitude: 110.4167 }, { latitude: -6.9667, longitude: 110.4167 })).toBe(0);
  });

  it("calculates a plausible Semarang distance", () => {
    const distance = haversineDistance({ latitude: -6.9667, longitude: 110.4167 }, { latitude: -6.9905, longitude: 110.4229 });
    expect(distance).toBeGreaterThan(2_500);
    expect(distance).toBeLessThan(3_000);
  });

  it("samples long route segments", () => {
    expect(sampleRoute([{ latitude: -6.96, longitude: 110.41 }, { latitude: -7.0, longitude: 110.43 }], 200).length).toBeGreaterThan(10);
  });
});
