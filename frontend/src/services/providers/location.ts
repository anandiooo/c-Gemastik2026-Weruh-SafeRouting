import { Linking } from "react-native";
import * as ExpoLocation from "expo-location";
import { SEMARANG_CENTER } from "@/config/env";
import type { LocationProvider } from "@/services/contracts";
import type { Coordinate, LocationPermissionResult } from "@/types";
import { AppError } from "@/utils/errors";

export class ExpoLocationProvider implements LocationProvider {
  async requestForegroundPermission(): Promise<LocationPermissionResult> {
    const result = await ExpoLocation.requestForegroundPermissionsAsync();
    if (result.status === ExpoLocation.PermissionStatus.GRANTED) return { status: "granted", canAskAgain: result.canAskAgain };
    return { status: result.canAskAgain ? "denied" : "blocked", canAskAgain: result.canAskAgain };
  }

  async getCurrentPosition(): Promise<Coordinate> {
    const servicesEnabled = await ExpoLocation.hasServicesEnabledAsync();
    if (!servicesEnabled) throw new AppError("LOCATION_UNAVAILABLE", "Layanan lokasi perangkat sedang nonaktif.");
    try {
      const result = await ExpoLocation.getCurrentPositionAsync({ accuracy: ExpoLocation.Accuracy.Balanced });
      return { latitude: result.coords.latitude, longitude: result.coords.longitude };
    } catch (error) {
      throw new AppError("LOCATION_UNAVAILABLE", undefined, error);
    }
  }

  async watchPosition(callback: (coordinate: Coordinate) => void) {
    const subscription = await ExpoLocation.watchPositionAsync(
      { accuracy: ExpoLocation.Accuracy.Balanced, distanceInterval: 15, timeInterval: 4000 },
      (result) => callback({ latitude: result.coords.latitude, longitude: result.coords.longitude }),
    );
    return () => subscription.remove();
  }

  async reverseGeocode(coordinate: Coordinate) {
    const result = await ExpoLocation.reverseGeocodeAsync(coordinate);
    const first = result[0];
    if (!first) return `${coordinate.latitude.toFixed(5)}, ${coordinate.longitude.toFixed(5)}`;
    return [first.street, first.name, first.district, first.city].filter(Boolean).filter((item, index, all) => all.indexOf(item) === index).join(", ");
  }

  async openSettings() {
    await Linking.openSettings();
  }
}

export class DemoLocationProvider implements LocationProvider {
  private index = 0;
  private readonly path: Coordinate[] = [
    SEMARANG_CENTER,
    { latitude: -6.9704, longitude: 110.4152 },
    { latitude: -6.9762, longitude: 110.4136 },
    { latitude: -6.9828, longitude: 110.417 },
    { latitude: -6.9905, longitude: 110.4229 },
  ];

  async requestForegroundPermission() { return { status: "granted", canAskAgain: true } as const; }
  async getCurrentPosition() { return this.path[this.index]; }
  async watchPosition(callback: (coordinate: Coordinate) => void) {
    const interval = setInterval(() => {
      this.index = Math.min(this.path.length - 1, this.index + 1);
      callback(this.path[this.index]);
    }, 1800);
    return () => clearInterval(interval);
  }
  async reverseGeocode() { return "Lokasi demo — pusat Kota Semarang"; }
  async openSettings() { throw new AppError("PROVIDER_UNAVAILABLE", "Pengaturan perangkat tidak digunakan dalam mode demo."); }
}

export const expoLocationProvider = new ExpoLocationProvider();
export const demoLocationProvider = new DemoLocationProvider();
