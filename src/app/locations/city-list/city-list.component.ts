import { Component } from '@angular/core';
import { combineLatest, map } from 'rxjs';
import { City, State } from '../location.model';
import { LocationService } from '../location.service';

@Component({
  selector: 'app-city-list',
  templateUrl: './city-list.component.html',
  styleUrls: ['./city-list.component.scss']
})
export class CityListComponent {
  searchTerm = '';
  readonly vm$ = combineLatest([this.locationService.cities$, this.locationService.states$]).pipe(
    map(([cities, states]) => ({ cities, states }))
  );

  constructor(private locationService: LocationService) {}

  stateName(states: State[], stateId: number): string {
    return states.find((state) => state.id === stateId)?.name ?? 'Unknown';
  }

  filteredCities(cities: City[]): City[] {
    const term = this.searchTerm.trim().toLowerCase();
    return cities.filter((city) => !term || city.name.toLowerCase().includes(term) || city.tier.toLowerCase().includes(term));
  }

  deleteCity(city: City): void {
    if (confirm(`Delete ${city.name}?`)) {
      this.locationService.deleteCity(city.id);
    }
  }

  trackByCityId(_: number, city: City): number {
    return city.id;
  }
}
