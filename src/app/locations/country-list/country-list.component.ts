import { Component } from '@angular/core';
import { Country } from '../location.model';
import { LocationService } from '../location.service';

@Component({
  selector: 'app-country-list',
  templateUrl: './country-list.component.html',
  styleUrls: ['./country-list.component.scss']
})
export class CountryListComponent {
  searchTerm = '';
  readonly countries$ = this.locationService.countries$;

  constructor(private locationService: LocationService) {}

  filteredCountries(countries: Country[]): Country[] {
    const term = this.searchTerm.trim().toLowerCase();
    return countries.filter((country) => !term || country.name.toLowerCase().includes(term) || country.code.toLowerCase().includes(term));
  }

  deleteCountry(country: Country): void {
    if (confirm(`Delete ${country.name}? Related states and cities will also be removed.`)) {
      this.locationService.deleteCountry(country.id);
    }
  }

  trackByCountryId(_: number, country: Country): number {
    return country.id;
  }
}
