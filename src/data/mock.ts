import type { AlertItem, Incident, RouteOption } from '@/types';

export const incidents: Incident[] = [
  {
    id: 'inc-1', category: 'Tawuran', title: 'Tawuran di Jalan Pemuda',
    location: 'Jl. Pemuda, Semarang Tengah',
    description: 'Keributan antar kelompok dilaporkan dekat simpang jalan. Hindari area sampai situasi dinyatakan aman.',
    timeLabel: '25 menit lalu', risk: 'high', status: 'verified', confirmations: 12,
    latitude: -6.982, longitude: 110.409,
  },
  {
    id: 'inc-2', category: 'Pencurian', title: 'Pencurian kendaraan',
    location: 'Jl. Ahmad Yani, Semarang',
    description: 'Laporan kehilangan kendaraan di area parkir. Tetap waspada dan gunakan pengamanan tambahan.',
    timeLabel: '1 jam lalu', risk: 'medium', status: 'review', confirmations: 5,
    latitude: -6.994, longitude: 110.421,
  },
  {
    id: 'inc-3', category: 'Aktivitas mencurigakan', title: 'Aktivitas mencurigakan',
    location: 'Simpang Lima, Semarang',
    description: 'Beberapa warga melaporkan aktivitas mencurigakan di sekitar area.',
    timeLabel: '2 jam lalu', risk: 'low', status: 'pending', confirmations: 2,
    latitude: -6.99, longitude: 110.423,
  },
];

export const routes: RouteOption[] = [
  { id: 'route-safe', label: 'Direkomendasikan', duration: 23, distance: 8.4, risk: 'low', riskReduction: 38, incidentCount: 1, recommended: true },
  { id: 'route-fast', label: 'Tercepat', duration: 18, distance: 7.2, risk: 'high', incidentCount: 4 },
  { id: 'route-alt', label: 'Alternatif', duration: 21, distance: 7.9, risk: 'medium', incidentCount: 2 },
];

export const seedAlerts: AlertItem[] = [
  { id: 'alert-1', incidentId: 'inc-1', title: 'Risiko tinggi di rute Anda', body: 'Tawuran terverifikasi 500 meter di depan.', timeLabel: '2 menit lalu', risk: 'high', read: false },
  { id: 'alert-2', incidentId: 'inc-2', title: 'Pencurian di sekitar Anda', body: 'Tetap waspada saat melewati Jalan Ahmad Yani.', timeLabel: '1 jam lalu', risk: 'medium', read: false },
  { id: 'alert-3', incidentId: 'inc-3', title: 'Informasi area', body: 'Aktivitas mencurigakan telah dilaporkan.', timeLabel: '2 jam lalu', risk: 'low', read: true },
];
