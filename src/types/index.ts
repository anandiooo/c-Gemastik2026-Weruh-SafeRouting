export type RiskLevel = 'low' | 'medium' | 'high';
export type VerificationStatus = 'pending' | 'review' | 'verified' | 'rejected';

export type Incident = {
  id: string;
  category: string;
  title: string;
  location: string;
  description: string;
  timeLabel: string;
  risk: RiskLevel;
  status: VerificationStatus;
  confirmations: number;
  latitude: number;
  longitude: number;
};

export type RouteOption = {
  id: string;
  label: string;
  duration: number;
  distance: number;
  risk: RiskLevel;
  riskReduction?: number;
  incidentCount: number;
  recommended?: boolean;
};

export type AlertItem = {
  id: string;
  incidentId: string;
  title: string;
  body: string;
  timeLabel: string;
  risk: RiskLevel;
  read: boolean;
};
