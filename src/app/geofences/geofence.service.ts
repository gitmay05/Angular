import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map, take } from 'rxjs';
import { EmployeeGeofenceMapping, EmployeeGeofencePayload, Geofence, GeofencePayload } from './geofence.model';

const GEOFENCE_KEY = 'peopledesk-geofences';
const MAPPING_KEY = 'peopledesk-employee-geofences';

@Injectable({
  providedIn: 'root'
})
export class GeofenceService {
  private readonly geofencesSubject = new BehaviorSubject<Geofence[]>(this.loadFromStorage<Geofence>(GEOFENCE_KEY));
  private readonly mappingsSubject = new BehaviorSubject<EmployeeGeofenceMapping[]>(this.loadFromStorage<EmployeeGeofenceMapping>(MAPPING_KEY));

  readonly geofences$ = this.geofencesSubject.asObservable();
  readonly mappings$ = this.mappingsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.seedGeofences();
    this.seedMappings();
  }

  getGeofence(id: number): Observable<Geofence | undefined> {
    return this.geofences$.pipe(map((geofences) => geofences.find((geofence) => geofence.id === id)));
  }

  createGeofence(payload: GeofencePayload): void {
    const geofences = this.geofencesSubject.value;
    this.setGeofences([{ ...payload, id: this.nextId(geofences) }, ...geofences]);
  }

  updateGeofence(id: number, payload: GeofencePayload): void {
    this.setGeofences(this.geofencesSubject.value.map((geofence) => geofence.id === id ? { ...payload, id } : geofence));
  }

  deleteGeofence(id: number): void {
    this.setGeofences(this.geofencesSubject.value.filter((geofence) => geofence.id !== id));
    this.setMappings(this.mappingsSubject.value.filter((mapping) => mapping.geofenceId !== id));
  }

  getMapping(id: number): Observable<EmployeeGeofenceMapping | undefined> {
    return this.mappings$.pipe(map((mappings) => mappings.find((mapping) => mapping.id === id)));
  }

  createMapping(payload: EmployeeGeofencePayload): void {
    const mappings = this.mappingsSubject.value;
    this.setMappings([{ ...payload, id: this.nextId(mappings) }, ...mappings]);
  }

  updateMapping(id: number, payload: EmployeeGeofencePayload): void {
    this.setMappings(this.mappingsSubject.value.map((mapping) => mapping.id === id ? { ...payload, id } : mapping));
  }

  deleteMapping(id: number): void {
    this.setMappings(this.mappingsSubject.value.filter((mapping) => mapping.id !== id));
  }

  private seedGeofences(): void {
    if (this.geofencesSubject.value.length) {
      return;
    }

    this.http.get<Geofence[]>('assets/data/geofences.json').pipe(take(1)).subscribe((geofences) => {
      this.setGeofences(geofences);
    });
  }

  private seedMappings(): void {
    if (this.mappingsSubject.value.length) {
      return;
    }

    this.http.get<EmployeeGeofenceMapping[]>('assets/data/employee-geofence-mappings.json').pipe(take(1)).subscribe((mappings) => {
      this.setMappings(mappings);
    });
  }

  private setGeofences(geofences: Geofence[]): void {
    this.geofencesSubject.next(geofences);
    localStorage.setItem(GEOFENCE_KEY, JSON.stringify(geofences));
  }

  private setMappings(mappings: EmployeeGeofenceMapping[]): void {
    this.mappingsSubject.next(mappings);
    localStorage.setItem(MAPPING_KEY, JSON.stringify(mappings));
  }

  private loadFromStorage<T>(key: string): T[] {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) as T[] : [];
  }

  private nextId(items: Array<{ id: number }>): number {
    return items.reduce((highestId, item) => Math.max(highestId, item.id), 0) + 1;
  }
}
