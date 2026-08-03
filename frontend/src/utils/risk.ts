import type { Incident, RawRouteCandidate, RiskLevel, RiskZone, RouteCandidate, RoutePreference } from "@/types";
import { haversineDistance, nearestDistanceToRoute, sampleRoute } from "./geo";

const preferenceLambda: Record<RoutePreference, number> = { fastest: 0.2, balanced: 0.5, safest: 0.75 };

export function freshnessDecay(ageMinutes: number, halfLifeMinutes: number) {
  return 2 ** (-Math.max(0, ageMinutes) / halfLifeMinutes);
}

export function spatialDecay(distanceMeters: number, sigmaMeters: number) {
  return Math.exp(-(distanceMeters ** 2) / (2 * sigmaMeters ** 2));
}

function halfLifeFor(incident: Incident) {
  if (incident.sourceType === "news") return 0;
  if (incident.sourceType === "cctv" && incident.validationStatus !== "verified") return 30;
  if (incident.category === "tawuran" || incident.category === "begal") return 60;
  if (incident.category === "suspicious_activity") return 180;
  return 720;
}

function incidentRiskAt(incident: Incident, coordinate: { latitude: number; longitude: number }, now: Date) {
  const halfLife = halfLifeFor(incident);
  if (!halfLife || incident.validationStatus === "rejected" || incident.validationStatus === "expired") return 0;
  const ageMinutes = (now.getTime() - new Date(incident.eventTime).getTime()) / 60_000;
  const validationWeight = incident.validationStatus === "verified" ? 1 : incident.validationStatus === "review" ? 0.7 : 0.4;
  return incident.severity * 20 * incident.confidence * validationWeight * freshnessDecay(ageMinutes, halfLife) * spatialDecay(haversineDistance(incident.coordinate, coordinate), 450);
}

export function riskLevel(score: number): RiskLevel {
  if (score >= 75) return "critical";
  if (score >= 50) return "high";
  if (score >= 25) return "medium";
  return "low";
}

export function scoreRoute(route: RawRouteCandidate, incidents: Incident[], zones: RiskZone[], now = new Date()) {
  const samples = sampleRoute(route.coordinates);
  const segmentRisks = samples.map((sample) => {
    const live = incidents.reduce((sum, incident) => sum + incidentRiskAt(incident, sample, now), 0);
    const zoneRisk = zones.reduce((sum, zone) => {
      const distance = haversineDistance(zone.center, sample);
      return sum + zone.finalRisk * spatialDecay(distance, Math.max(zone.radiusMeters, 100));
    }, 0);
    return Math.min(100, live + zoneRisk * 0.45);
  });
  const weightedMeanRisk = segmentRisks.reduce((sum, value) => sum + value, 0) / Math.max(1, segmentRisks.length);
  const maximumSegmentRisk = Math.max(0, ...segmentRisks);
  return {
    riskScore: 0.7 * weightedMeanRisk + 0.3 * maximumSegmentRisk,
    maximumSegmentRisk,
    nearbyIncidentIds: incidents.filter((incident) => nearestDistanceToRoute(incident.coordinate, route.coordinates) <= 500).map((incident) => incident.id),
    nearbyHighRiskZoneIds: zones.filter((zone) => zone.level === "high" || zone.level === "critical").filter((zone) => nearestDistanceToRoute(zone.center, route.coordinates) <= zone.radiusMeters).map((zone) => zone.id),
  };
}

export function rankRoutes(rawRoutes: RawRouteCandidate[], incidents: Incident[], zones: RiskZone[], preference: RoutePreference, now = new Date()): RouteCandidate[] {
  if (!rawRoutes.length) return [];
  const scored = rawRoutes.map((route) => ({ ...route, ...scoreRoute(route, incidents, zones, now) }));
  const minDuration = Math.min(...scored.map((route) => route.durationSeconds));
  const maxDuration = Math.max(...scored.map((route) => route.durationSeconds));
  const minRisk = Math.min(...scored.map((route) => route.riskScore));
  const maxRisk = Math.max(...scored.map((route) => route.riskScore));
  const fastestNearby = scored.find((route) => route.durationSeconds === minDuration)?.nearbyIncidentIds ?? [];
  const lambda = preferenceLambda[preference];
  const fastestId = [...scored].sort((a, b) => a.durationSeconds - b.durationSeconds)[0].id;
  const safestId = [...scored].sort((a, b) => a.riskScore - b.riskScore).find((route) => route.id !== fastestId)?.id ?? fastestId;
  const prepared = scored
    .map((route) => {
      const normalizedTravelTime = (route.durationSeconds - minDuration) / Math.max(1, maxDuration - minDuration);
      const normalizedRouteRisk = (route.riskScore - minRisk) / Math.max(1, maxRisk - minRisk);
      const avoidedIncidentIds = fastestNearby.filter((id) => !route.nearbyIncidentIds.includes(id));
      const riskReduction = maxRisk ? Math.max(0, Math.round(((maxRisk - route.riskScore) / maxRisk) * 100)) : 0;
      const overhead = Math.round(((route.durationSeconds - minDuration) / minDuration) * 100);
      const routePreference: RoutePreference = route.id === fastestId ? "fastest" : route.id === safestId ? "safest" : "balanced";
      return {
        ...route,
        name: routePreference === "fastest" ? "Rute Tercepat" : routePreference === "safest" ? "Rute Risiko Terendah" : "Rute Seimbang",
        preference: routePreference,
        travelTimeOverheadPercent: overhead,
        avoidedIncidentIds,
        avoidedHighRiskZoneIds: route.nearbyHighRiskZoneIds,
        explanation: [
          overhead ? `${Math.ceil((route.durationSeconds - minDuration) / 60)} menit lebih lama dari rute tercepat.` : "Waktu tempuh tercepat dari pilihan tersedia.",
          `${riskReduction}% estimasi risiko lebih rendah dibanding rute dengan paparan tertinggi.`,
          `${avoidedIncidentIds.length} laporan aktif dan ${route.nearbyHighRiskZoneIds.length} area berisiko tinggi dihindari.`,
          "Skor merupakan estimasi prototipe; kondisi lapangan dapat berubah.",
        ],
        generalizedCost: (1 - lambda) * normalizedTravelTime + lambda * normalizedRouteRisk,
        label: routePreference === "fastest" ? "Tercepat" : routePreference === "safest" ? "Risiko Terendah" : "Seimbang",
        duration: Math.max(1, Math.round(route.durationSeconds / 60)),
        distance: route.distanceMeters / 1000,
        risk: riskLevel(route.riskScore),
        riskReduction,
        incidentCount: route.nearbyIncidentIds.length,
      } satisfies RouteCandidate;
    });
  const recommendedId = [...prepared].sort((a, b) => a.generalizedCost - b.generalizedCost)[0].id;
  const order: Record<RoutePreference, number> = { fastest: 0, balanced: 1, safest: 2 };
  return prepared.sort((a, b) => order[a.preference] - order[b.preference]).map((route) => ({
      ...route,
      recommended: route.id === recommendedId,
    }));
}
