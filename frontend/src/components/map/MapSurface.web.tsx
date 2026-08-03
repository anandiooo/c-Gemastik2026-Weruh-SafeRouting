import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { memo, useEffect } from "react";
import { Circle, CircleMarker, MapContainer, Marker, Polyline, Popup, TileLayer, useMap, useMapEvents } from "react-leaflet";
import { View } from "react-native";
import { SEMARANG_CENTER } from "@/config/env";
import { colors, radius, sizes } from "@/theme/tokens";
import type { Coordinate } from "@/types";
import type { MapSurfaceProps } from "./MapSurface.types";

const riskColors = { low: colors.riskLow, medium: colors.riskCaution, high: colors.riskHigh, critical: colors.riskCritical } as const;
const categoryGlyphs = { begal: "S", tawuran: "K", theft: "P", harassment: "H", suspicious_activity: "!", other: "i" } as const;
const toLatLng = (coordinate: Coordinate): [number, number] => [coordinate.latitude, coordinate.longitude];
const icon = (color: string, glyph = "") => L.divIcon({ className: "", html: `<span aria-hidden="true" style="display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:${color};border:3px solid ${colors.white};box-shadow:0 2px 7px ${colors.overlay};color:${colors.white};font:700 14px system-ui">${glyph}</span>`, iconSize: [40, 40], iconAnchor: [20, 20] });

function Events({ onSelect }: { onSelect?: (coordinate: Coordinate) => void }) {
  useMapEvents({ click: (event) => onSelect?.({ latitude: event.latlng.lat, longitude: event.latlng.lng }) });
  return null;
}

function Camera({ props }: { props: MapSurfaceProps }) {
  const map = useMap();
  useEffect(() => {
    if (props.recenterKey) map.setView(toLatLng(props.userCoordinate ?? props.origin ?? SEMARANG_CENTER), 15, { animate: false });
  }, [map, props.recenterKey, props.userCoordinate, props.origin]);
  useEffect(() => {
    if (!props.fitKey) return;
    const points = props.routes?.flatMap((route) => route.coordinates).map(toLatLng) ?? [];
    if (points.length > 1) map.fitBounds(points, { padding: [48, 72], animate: false });
  }, [map, props.fitKey, props.routes]);
  return null;
}

function WebMapSurface(props: MapSurfaceProps) {
  return <View style={{ height: props.compact ? sizes.mapCompact : sizes.mapDefault, borderRadius: radius.xl, overflow: "hidden", borderWidth: 1, borderColor: colors.border }} testID={props.testID}>
    <MapContainer center={toLatLng(SEMARANG_CENTER)} zoom={13} style={{ width: "100%", height: "100%" }} scrollWheelZoom>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Events onSelect={props.onSelectCoordinate} /><Camera props={props} />
      {props.riskZones?.map((zone) => <Circle key={zone.id} center={toLatLng(zone.center)} radius={zone.radiusMeters} pathOptions={{ color: riskColors[zone.level], fillColor: riskColors[zone.level], fillOpacity: 0.14, weight: 2, dashArray: zone.level === "critical" ? "4 4" : undefined }} />)}
      {props.routes?.filter((route) => route.id !== props.selectedRouteId).map((route) => <Polyline key={route.id} positions={route.coordinates.map(toLatLng)} pathOptions={{ color: colors.routeUnselected, weight: 3, opacity: 0.65, dashArray: "8 6" }} />)}
      {props.routes?.filter((route) => route.id === props.selectedRouteId).map((route) => <Polyline key={`${route.id}-outline`} positions={route.coordinates.map(toLatLng)} pathOptions={{ color: colors.routeOutline, weight: 8, opacity: 1 }} />)}
      {props.routes?.filter((route) => route.id === props.selectedRouteId).map((route) => <Polyline key={route.id} positions={route.coordinates.map(toLatLng)} pathOptions={{ color: colors.routeSelected, weight: 6, opacity: 1 }} />)}
      {props.incidents?.map((incident) => <Marker key={incident.id} position={toLatLng(incident.coordinate)} icon={icon(riskColors[incident.risk], categoryGlyphs[incident.category])} opacity={props.selectedIncidentId && props.selectedIncidentId !== incident.id ? 0.6 : 1} eventHandlers={{ click: () => props.onIncidentPress?.(incident.id) }}><Popup><strong>{incident.title}</strong><br />{incident.categoryLabel} · {incident.timeLabel}<br />Risiko {incident.risk}</Popup></Marker>)}
      {props.userCoordinate ? <CircleMarker center={toLatLng(props.userCoordinate)} radius={9} pathOptions={{ color: colors.white, fillColor: colors.blue, fillOpacity: 1, weight: 3 }} /> : null}
      {props.origin ? <Marker position={toLatLng(props.origin)} icon={icon(colors.mapOrigin, "A")} /> : null}
      {props.destination ? <Marker position={toLatLng(props.destination)} icon={icon(colors.mapDestination, "T")} /> : null}
      {props.selectedCoordinate ? <Marker position={toLatLng(props.selectedCoordinate)} icon={icon(colors.actionPrimary, "✓")} draggable={Boolean(props.onSelectedCoordinateChange)} eventHandlers={{ dragend: (event) => { const marker = event.target as L.Marker; const point = marker.getLatLng(); props.onSelectedCoordinateChange?.({ latitude: point.lat, longitude: point.lng }); } }} /> : null}
    </MapContainer>
  </View>;
}

export const MapSurface = memo(WebMapSurface);
