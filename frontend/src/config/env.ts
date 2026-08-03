import type { Coordinate } from "@/types";

export const SEMARANG_CENTER: Coordinate = { latitude: -6.9667, longitude: 110.4167 };

export const appConfig = {
  dataSource: (process.env.EXPO_PUBLIC_DATA_SOURCE === "api" ? "api" : "mock") as "mock" | "api",
  apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL ?? "",
  routingProvider: process.env.EXPO_PUBLIC_ROUTING_PROVIDER === "mock" ? "mock" : "osrm",
  osrmBaseUrl: process.env.EXPO_PUBLIC_OSRM_BASE_URL ?? "https://router.project-osrm.org",
  demoModeDefault: process.env.EXPO_PUBLIC_DEMO_MODE !== "false",
  requestTimeoutMs: 8_000,
} as const;
