import { describe, expect, it } from "vitest";
import { seedIncidents, seedRiskZones } from "@/data/mock/seeds";
import type { RawRouteCandidate } from "@/types";
import { freshnessDecay, rankRoutes, scoreRoute, spatialDecay } from "./risk";

const routes: RawRouteCandidate[] = [
  { id: "fast", durationSeconds: 900, distanceMeters: 5200, coordinates: [{ latitude: -6.9667, longitude: 110.4167 }, { latitude: -6.982, longitude: 110.409 }, { latitude: -6.9905, longitude: 110.4229 }] },
  { id: "balanced", durationSeconds: 1050, distanceMeters: 6100, coordinates: [{ latitude: -6.9667, longitude: 110.4167 }, { latitude: -6.974, longitude: 110.43 }, { latitude: -6.9905, longitude: 110.4229 }] },
  { id: "safe", durationSeconds: 1200, distanceMeters: 6900, coordinates: [{ latitude: -6.9667, longitude: 110.4167 }, { latitude: -6.978, longitude: 110.445 }, { latitude: -6.9905, longitude: 110.4229 }] },
];

describe("risk decay", () => {
  it("halves freshness at one half-life", () => expect(freshnessDecay(60, 60)).toBeCloseTo(0.5));
  it("has full spatial relevance at zero distance", () => expect(spatialDecay(0, 450)).toBe(1));
});

describe("route risk", () => {
  it("preserves maximum segment exposure in route score", () => {
    const result = scoreRoute(routes[0], seedIncidents, seedRiskZones);
    expect(result.riskScore).toBeGreaterThan(0);
    expect(result.maximumSegmentRisk).toBeGreaterThanOrEqual(result.riskScore);
  });

  it("ranks and explains all candidates for each preference", () => {
    const ranked = rankRoutes(routes, seedIncidents, seedRiskZones, "safest");
    expect(ranked).toHaveLength(3);
    expect(ranked.filter((route) => route.recommended)).toHaveLength(1);
    expect(ranked.every((route) => route.explanation.length === 4)).toBe(true);
    expect(ranked.every((route) => Number.isFinite(route.generalizedCost))).toBe(true);
  });
});
