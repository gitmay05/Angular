import { Component } from '@angular/core';
import { combineLatest, map } from 'rxjs';
import { Country, State } from '../location.model';
import { LocationService } from '../location.service';

@Component({
  selector: 'app-state-list',
  templateUrl: './state-list.component.html',
  styleUrls: ['./state-list.component.scss']
})
export class StateListComponent {
  searchTerm = '';
  readonly vm$ = combineLatest([this.locationService.states$, this.locationService.countries$]).pipe(
    map(([states, countries]) => ({ states, countries }))
  );

  constructor(private locationService: LocationService) {}

  countryName(countries: Country[], countryId: number): string {
    return countries.find((country) => country.id === countryId)?.name ?? 'Unknown';
  }

  filteredStates(states: State[]): State[] {
    const term = this.searchTerm.trim().toLowerCase();
    return states.filter((state) => !term || state.name.toLowerCase().includes(term) || state.gstCode.toLowerCase().includes(term));
  }

  deleteState(state: State): void {
    if (confirm(`Delete ${state.name}? Related cities will also be removed.`)) {
      this.locationService.deleteState(state.id);
    }
  }

  trackByStateId(_: number, state: State): number {
    return state.id;
  }
}
