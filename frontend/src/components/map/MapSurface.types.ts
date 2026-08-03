import type { Coordinate, Incident, RiskZone, RouteCandidate } from "@/types";

export type MapSurfaceProps = {
  incidents?: Incident[];
  riskZones?: RiskZone[];
  routes?: RouteCandidate[];
  selectedIncidentId?: string;
  selectedRouteId?: string;
  userCoordinate?: Coordinate;
  origin?: Coordinate;
  destination?: Coordinate;
  selectedCoordinate?: Coordinate;
  onIncidentPress?: (id: string) => void;
  onSelectCoordinate?: (coordinate: Coordinate) => void;
  onSelectedCoordinateChange?: (coordinate: Coordinate) => void;
  compact?: boolean;
  recenterKey?: number;
  fitKey?: number;
  testID?: string;
};
