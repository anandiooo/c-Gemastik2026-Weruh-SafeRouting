import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { repositories } from "@/services/repositories";
import { useAppStore } from "@/store/useAppStore";
import type { Coordinate, CreateReportInput, RoutePreference } from "@/types";

export const queryKeys = {
  incidents: ["incidents"] as const,
  incident: (id: string) => ["incidents", id] as const,
  riskZones: ["risk-zones"] as const,
  alerts: ["alerts"] as const,
  alert: (id: string) => ["alerts", id] as const,
  reports: ["reports", "mine"] as const,
  report: (id: string) => ["reports", "mine", id] as const,
  profile: ["profile"] as const,
  routes: (origin: Coordinate, destination: Coordinate, preference: RoutePreference) => ["routes", origin.latitude, origin.longitude, destination.latitude, destination.longitude, preference] as const,
};

export const useIncidents = () => useQuery({ queryKey: queryKeys.incidents, queryFn: () => repositories.incidents.list(), staleTime: 30_000 });
export const useIncident = (id?: string) => useQuery({ queryKey: queryKeys.incident(id ?? ""), queryFn: () => repositories.incidents.getById(id!), enabled: Boolean(id) });
export const useRiskZones = () => useQuery({ queryKey: queryKeys.riskZones, queryFn: () => repositories.incidents.listRiskZones(), staleTime: 60_000 });
export const useAlerts = () => useQuery({ queryKey: queryKeys.alerts, queryFn: () => repositories.alerts.list() });
export const useAlert = (id?: string) => useQuery({ queryKey: queryKeys.alert(id ?? ""), queryFn: () => repositories.alerts.getById(id!), enabled: Boolean(id) });
export const useReports = () => useQuery({ queryKey: queryKeys.reports, queryFn: () => repositories.reports.listMine() });
export const useReport = (id?: string) => useQuery({ queryKey: queryKeys.report(id ?? ""), queryFn: () => repositories.reports.getMineById(id!), enabled: Boolean(id) });
export const useProfile = () => useQuery({ queryKey: queryKeys.profile, queryFn: () => repositories.profile.get() });

export function useRouteRecommendations(origin?: Coordinate, destination?: Coordinate, preference: RoutePreference = "balanced") {
  return useQuery({
    queryKey: origin && destination ? queryKeys.routes(origin, destination, preference) : ["routes", "disabled"],
    queryFn: ({ signal }) => repositories.routes.recommend(origin!, destination!, preference, signal),
    enabled: Boolean(origin && destination), staleTime: 5 * 60_000, retry: 1,
  });
}

export function useSubmitReport() {
  const client = useQueryClient();
  return useMutation({ mutationFn: (input: CreateReportInput) => repositories.reports.create(input), onSuccess: (report) => { useAppStore.getState().saveSubmittedReport(report); client.invalidateQueries({ queryKey: queryKeys.reports }); } });
}

export function useAlertActions() {
  const client = useQueryClient();
  const invalidate = () => client.invalidateQueries({ queryKey: queryKeys.alerts });
  return {
    markRead: useMutation({ mutationFn: (id: string) => repositories.alerts.markRead(id), onSuccess: invalidate }),
    markAll: useMutation({ mutationFn: () => repositories.alerts.markAllRead(), onSuccess: invalidate }),
    dismiss: useMutation({ mutationFn: (id: string) => repositories.alerts.dismiss(id), onSuccess: invalidate }),
  };
}
