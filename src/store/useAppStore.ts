import { seedAlerts } from '@/data/mock';
import type { AlertItem } from '@/types';
import { create } from 'zustand';

type ReportDraft = {
  category: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  location: string;
  occurredAt: string;
  active: boolean;
};

type AppState = {
  selectedRouteId: string;
  setSelectedRouteId: (id: string) => void;
  reportDraft: ReportDraft;
  updateReportDraft: (patch: Partial<ReportDraft>) => void;
  resetReportDraft: () => void;
  alerts: AlertItem[];
  markAlertRead: (id: string) => void;
};

const defaultDraft: ReportDraft = {
  category: 'Tawuran',
  description: '',
  severity: 'high',
  location: 'Lokasi saya saat ini',
  occurredAt: 'Sekarang',
  active: true,
};

export const useAppStore = create<AppState>((set) => ({
  selectedRouteId: 'route-safe',
  setSelectedRouteId: (id) => set({ selectedRouteId: id }),
  reportDraft: defaultDraft,
  updateReportDraft: (patch) => set((state) => ({ reportDraft: { ...state.reportDraft, ...patch } })),
  resetReportDraft: () => set({ reportDraft: defaultDraft }),
  alerts: seedAlerts,
  markAlertRead: (id) => set((state) => ({ alerts: state.alerts.map((item) => item.id === id ? { ...item, read: true } : item) })),
}));
