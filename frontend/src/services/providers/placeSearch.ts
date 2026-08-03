import { semarangPlaces } from "@/data/semarang/places";
import type { PlaceSearchProvider } from "@/services/contracts";
import { clone } from "@/data/mock/seeds";
import { withLatency } from "@/services/mock/latency";

const normalize = (value: string) => value.toLocaleLowerCase("id-ID").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export class LocalSemarangPlaceSearchProvider implements PlaceSearchProvider {
  search(query: string) {
    return withLatency(() => {
      const term = normalize(query.trim());
      if (!term) return clone(semarangPlaces);
      return clone(semarangPlaces.filter((place) => normalize(`${place.name} ${place.address} ${place.district} ${place.category}`).includes(term)));
    }, { min: 120, key: query });
  }
}

export const placeSearchProvider = new LocalSemarangPlaceSearchProvider();
