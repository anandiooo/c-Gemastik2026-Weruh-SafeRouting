import type { Coordinate } from "@/types";

const EARTH_RADIUS_METERS = 6_371_000;
const toRadians = (value: number) => (value * Math.PI) / 180;

export function haversineDistance(a: Coordinate, b: Coordinate) {
  const latitudeDelta = toRadians(b.latitude - a.latitude);
  const longitudeDelta = toRadians(b.longitude - a.longitude);
  const latitudeA = toRadians(a.latitude);
  const latitudeB = toRadians(b.latitude);
  const h = Math.sin(latitudeDelta / 2) ** 2 + Math.cos(latitudeA) * Math.cos(latitudeB) * Math.sin(longitudeDelta / 2) ** 2;
  return 2 * EARTH_RADIUS_METERS * Math.asin(Math.sqrt(h));
}

export function sampleRoute(coordinates: Coordinate[], intervalMeters = 120) {
  if (coordinates.length < 2) return [...coordinates];
  const samples: Coordinate[] = [coordinates[0]];
  for (let i = 1; i < coordinates.length; i += 1) {
    const start = coordinates[i - 1];
    const end = coordinates[i];
    const distance = haversineDistance(start, end);
    const divisions = Math.max(1, Math.ceil(distance / intervalMeters));
    for (let step = 1; step <= divisions; step += 1) {
      const ratio = step / divisions;
      samples.push({
        latitude: start.latitude + (end.latitude - start.latitude) * ratio,
        longitude: start.longitude + (end.longitude - start.longitude) * ratio,
      });
    }
  }
  return samples;
}

export function nearestDistanceToRoute(point: Coordinate, route: Coordinate[]) {
  return Math.min(...sampleRoute(route, 80).map((sample) => haversineDistance(point, sample)));
}

export function formatDistance(meters: number) {
  return meters < 1000 ? `${Math.round(meters)} m` : `${(meters / 1000).toFixed(1).replace(".", ",")} km`;
}
