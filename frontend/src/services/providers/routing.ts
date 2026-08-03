import { appConfig } from "@/config/env";
import type { RoutingProvider } from "@/services/contracts";
import type { Coordinate, RawRouteCandidate } from "@/types";
import { AppError, toAppError } from "@/utils/errors";
import { haversineDistance } from "@/utils/geo";

type OsrmResponse = { code?: string; routes?: { distance?: number; duration?: number; geometry?: { coordinates?: [number, number][] } }[] };

const routeCache = new Map<string, RawRouteCandidate[]>();
const cloneRoutes = (routes: RawRouteCandidate[]) => routes.map((route) => ({ ...route, coordinates: route.coordinates.map((coordinate) => ({ ...coordinate })) }));

export class OsrmRoutingProvider implements RoutingProvider {
  async getCandidateRoutes(origin: Coordinate, destination: Coordinate, callerSignal?: AbortSignal) {
    const cacheKey = `${origin.latitude.toFixed(5)},${origin.longitude.toFixed(5)}:${destination.latitude.toFixed(5)},${destination.longitude.toFixed(5)}`;
    const cached = routeCache.get(cacheKey);
    if (cached) return cloneRoutes(cached);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), appConfig.requestTimeoutMs);
    const abortFromCaller = () => controller.abort();
    callerSignal?.addEventListener("abort", abortFromCaller, { once: true });
    try {
      const coordinatePath = `${origin.longitude},${origin.latitude};${destination.longitude},${destination.latitude}`;
      const url = `${appConfig.osrmBaseUrl.replace(/\/$/, "")}/route/v1/driving/${coordinatePath}?alternatives=3&overview=full&geometries=geojson&steps=false`;
      const response = await fetch(url, { signal: controller.signal, headers: { Accept: "application/json" } });
      if (!response.ok) throw new AppError(response.status === 404 ? "ROUTE_NOT_FOUND" : "PROVIDER_UNAVAILABLE");
      const payload = await response.json() as OsrmResponse;
      if (payload.code !== "Ok" || !Array.isArray(payload.routes) || !payload.routes.length) throw new AppError("ROUTE_NOT_FOUND");
      const routes = payload.routes.map((route, index) => {
        if (!Number.isFinite(route.distance) || !Number.isFinite(route.duration) || !Array.isArray(route.geometry?.coordinates) || route.geometry.coordinates.length < 2) {
          throw new AppError("PROVIDER_UNAVAILABLE", "Layanan rute mengirim data yang tidak lengkap.");
        }
        return {
          id: `osrm-${cacheKey}-${index}`,
          distanceMeters: route.distance!, durationSeconds: route.duration!,
          coordinates: route.geometry.coordinates.map(([longitude, latitude]) => ({ latitude, longitude })),
        };
      });
      routeCache.set(cacheKey, cloneRoutes(routes));
      return routes;
    } catch (error) {
      if (controller.signal.aborted) throw new AppError("TIMEOUT");
      throw toAppError(error, "PROVIDER_UNAVAILABLE");
    } finally {
      clearTimeout(timeout);
      callerSignal?.removeEventListener("abort", abortFromCaller);
    }
  }
}

export class MockRoutingProvider implements RoutingProvider {
  async getCandidateRoutes(origin: Coordinate, destination: Coordinate) {
    const distance = haversineDistance(origin, destination);
    if (distance < 50) throw new AppError("ROUTE_NOT_FOUND", "Titik awal dan tujuan terlalu dekat.");
    const make = (id: string, bendLatitude: number, bendLongitude: number, factor: number): RawRouteCandidate => ({
      id,
      coordinates: [origin,
        { latitude: origin.latitude + (destination.latitude - origin.latitude) * 0.3 + bendLatitude, longitude: origin.longitude + (destination.longitude - origin.longitude) * 0.3 + bendLongitude },
        { latitude: origin.latitude + (destination.latitude - origin.latitude) * 0.65 - bendLatitude / 2, longitude: origin.longitude + (destination.longitude - origin.longitude) * 0.65 - bendLongitude / 2 },
        destination],
      distanceMeters: distance * factor,
      durationSeconds: (distance * factor / 7.2) + 180,
    });
    await new Promise((resolve) => setTimeout(resolve, 650));
    return [make("demo-fast", 0.002, -0.001, 1.18), make("demo-balanced", -0.004, 0.003, 1.34), make("demo-safe", 0.006, 0.004, 1.48)];
  }
}

export const osrmRoutingProvider = new OsrmRoutingProvider();
export const mockRoutingProvider = new MockRoutingProvider();
