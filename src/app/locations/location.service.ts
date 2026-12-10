import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { City, Country, State } from './location.model';

const COUNTRY_KEY = 'peopledesk-countries';
const STATE_KEY = 'peopledesk-states';
const CITY_KEY = 'peopledesk-cities';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private readonly countriesSubject = new BehaviorSubject<Country[]>(this.load(COUNTRY_KEY, [
    { id: 1, name: 'India', code: 'IN', status: 'Active' },
    { id: 2, name: 'United States', code: 'US', status: 'Active' }
  ]));

  private readonly statesSubject = new BehaviorSubject<State[]>(this.load(STATE_KEY, [
    { id: 1, name: 'Karnataka', countryId: 1, gstCode: '29', status: 'Active' },
    { id: 2, name: 'Maharashtra', countryId: 1, gstCode: '27', status: 'Active' },
    { id: 3, name: 'California', countryId: 2, gstCode: 'CA', status: 'Active' }
  ]));

  private readonly citiesSubject = new BehaviorSubject<City[]>(this.load(CITY_KEY, [
    { id: 1, name: 'Bengaluru', stateId: 1, tier: 'Tier 1', status: 'Active' },
    { id: 2, name: 'Mumbai', stateId: 2, tier: 'Tier 1', status: 'Active' },
    { id: 3, name: 'San Francisco', stateId: 3, tier: 'Tier 1', status: 'Active' }
  ]));

  readonly countries$ = this.countriesSubject.asObservable();
  readonly states$ = this.statesSubject.asObservable();
  readonly cities$ = this.citiesSubject.asObservable();

  getCountry(id: number): Observable<Country | undefined> {
    return this.countries$.pipe(map((countries) => countries.find((country) => country.id === id)));
  }

  createCountry(country: Omit<Country, 'id'>): void {
    const countries = this.countriesSubject.value;
    this.setCountries([{ ...country, id: this.nextId(countries) }, ...countries]);
  }

  updateCountry(country: Country): void {
    this.setCountries(this.countriesSubject.value.map((item) => item.id === country.id ? country : item));
  }

  deleteCountry(id: number): void {
    this.setCountries(this.countriesSubject.value.filter((country) => country.id !== id));
    const remainingStateIds = this.statesSubject.value.filter((state) => state.countryId !== id).map((state) => state.id);
    this.setStates(this.statesSubject.value.filter((state) => state.countryId !== id));
    this.setCities(this.citiesSubject.value.filter((city) => remainingStateIds.includes(city.stateId)));
  }

  getState(id: number): Observable<State | undefined> {
    return this.states$.pipe(map((states) => states.find((state) => state.id === id)));
  }

  createState(state: Omit<State, 'id'>): void {
    const states = this.statesSubject.value;
    this.setStates([{ ...state, id: this.nextId(states) }, ...states]);
  }

  updateState(state: State): void {
    this.setStates(this.statesSubject.value.map((item) => item.id === state.id ? state : item));
  }

  deleteState(id: number): void {
    this.setStates(this.statesSubject.value.filter((state) => state.id !== id));
    this.setCities(this.citiesSubject.value.filter((city) => city.stateId !== id));
  }

  getCity(id: number): Observable<City | undefined> {
    return this.cities$.pipe(map((cities) => cities.find((city) => city.id === id)));
  }

  createCity(city: Omit<City, 'id'>): void {
    const cities = this.citiesSubject.value;
    this.setCities([{ ...city, id: this.nextId(cities) }, ...cities]);
  }

  updateCity(city: City): void {
    this.setCities(this.citiesSubject.value.map((item) => item.id === city.id ? city : item));
  }

  deleteCity(id: number): void {
    this.setCities(this.citiesSubject.value.filter((city) => city.id !== id));
  }

  private setCountries(countries: Country[]): void {
    this.countriesSubject.next(countries);
    localStorage.setItem(COUNTRY_KEY, JSON.stringify(countries));
  }

  private setStates(states: State[]): void {
    this.statesSubject.next(states);
    localStorage.setItem(STATE_KEY, JSON.stringify(states));
  }

  private setCities(cities: City[]): void {
    this.citiesSubject.next(cities);
    localStorage.setItem(CITY_KEY, JSON.stringify(cities));
  }

  private load<T>(key: string, fallback: T[]): T[] {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) as T[] : fallback;
  }

  private nextId(items: Array<{ id: number }>): number {
    return items.reduce((highestId, item) => Math.max(highestId, item.id), 0) + 1;
  }
}
