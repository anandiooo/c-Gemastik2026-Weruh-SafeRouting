import { memo, useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MapView, { Circle, Marker, Polyline, PROVIDER_DEFAULT } from "react-native-maps";
import { SEMARANG_CENTER } from "@/config/env";
import { colors, radius, sizes } from "@/theme/tokens";
import type { MapSurfaceProps } from "./MapSurface.types";

const riskColors = { low: colors.riskLow, medium: colors.riskCaution, high: colors.riskHigh, critical: colors.riskCritical } as const;
const categoryIcons = { begal: "shield-outline", tawuran: "people-outline", theft: "bag-remove-outline", harassment: "hand-left-outline", suspicious_activity: "eye-outline", other: "alert-circle-outline" } as const;

function NativeMapSurface(props: MapSurfaceProps) {
  const mapRef = useRef<MapView>(null);
  useEffect(() => {
    if (!props.recenterKey) return;
    mapRef.current?.setCamera({ center: props.userCoordinate ?? props.origin ?? SEMARANG_CENTER, zoom: 15 });
  }, [props.recenterKey, props.userCoordinate, props.origin]);
  useEffect(() => {
    if (!props.fitKey) return;
    const coordinates = props.routes?.flatMap((route) => route.coordinates) ?? [];
    if (coordinates.length > 1) mapRef.current?.fitToCoordinates(coordinates, { edgePadding: { top: 48, right: 48, bottom: 96, left: 48 }, animated: false });
  }, [props.fitKey, props.routes]);
  return <View style={[styles.container, props.compact && styles.compact]} testID={props.testID}>
    <MapView
      ref={mapRef}
      style={StyleSheet.absoluteFill}
      provider={PROVIDER_DEFAULT}
      initialRegion={{ ...SEMARANG_CENTER, latitudeDelta: 0.075, longitudeDelta: 0.055 }}
      onPress={(event) => props.onSelectCoordinate?.(event.nativeEvent.coordinate)}
      showsCompass
      showsScale
      accessibilityLabel="Peta interaktif risiko Kota Semarang"
    >
      {props.riskZones?.map((zone) => <Circle key={zone.id} center={zone.center} radius={zone.radiusMeters} fillColor={`${riskColors[zone.level]}22`} strokeColor={`${riskColors[zone.level]}AA`} strokeWidth={2} />)}
      {props.routes?.filter((route) => route.id !== props.selectedRouteId).map((route) => <Polyline key={route.id} coordinates={route.coordinates} strokeColor={colors.routeUnselected} strokeWidth={3} lineDashPattern={[8, 6]} zIndex={2} />)}
      {props.routes?.filter((route) => route.id === props.selectedRouteId).map((route) => <Polyline key={`${route.id}-outline`} coordinates={route.coordinates} strokeColor={colors.routeOutline} strokeWidth={8} zIndex={4} />)}
      {props.routes?.filter((route) => route.id === props.selectedRouteId).map((route) => <Polyline key={route.id} coordinates={route.coordinates} strokeColor={colors.routeSelected} strokeWidth={6} zIndex={5} />)}
      {props.incidents?.map((incident) => <Marker key={incident.id} coordinate={incident.coordinate} opacity={props.selectedIncidentId && props.selectedIncidentId !== incident.id ? 0.6 : 1} onPress={() => props.onIncidentPress?.(incident.id)} title={incident.title} description={`${incident.categoryLabel} · ${incident.timeLabel}`} accessibilityLabel={`Buka ${incident.categoryLabel}, ${incident.timeLabel}, risiko ${incident.risk}`} tracksViewChanges={false}><View style={[styles.marker, { backgroundColor: riskColors[incident.risk] }, props.selectedIncidentId === incident.id && styles.markerSelected]}><Ionicons name={categoryIcons[incident.category]} size={18} color={colors.white} /></View></Marker>)}
      {props.userCoordinate ? <Marker coordinate={props.userCoordinate} pinColor={colors.currentLocation} title="Lokasi saat ini" /> : null}
      {props.origin ? <Marker coordinate={props.origin} pinColor={colors.mapOrigin} title="Titik awal" /> : null}
      {props.destination ? <Marker coordinate={props.destination} pinColor={colors.mapDestination} title="Tujuan" /> : null}
      {props.selectedCoordinate ? <Marker coordinate={props.selectedCoordinate} pinColor={colors.actionPrimary} title="Lokasi terpilih" draggable={Boolean(props.onSelectedCoordinateChange)} onDragEnd={(event) => props.onSelectedCoordinateChange?.(event.nativeEvent.coordinate)} /> : null}
    </MapView>
  </View>;
}

export const MapSurface = memo(NativeMapSurface);
const styles = StyleSheet.create({ container: { height: sizes.mapDefault, overflow: "hidden", borderRadius: radius.xl, borderWidth: 1, borderColor: colors.border }, compact: { height: sizes.mapCompact }, marker: { width: 38, height: 38, borderRadius: 19, borderWidth: 3, borderColor: colors.white, alignItems: "center", justifyContent: "center" }, markerSelected: { width: 44, height: 44, borderRadius: 22, borderWidth: 4, borderColor: colors.actionPrimarySoft } });
