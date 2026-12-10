import { Component } from '@angular/core';
import { Geofence } from '../geofence.model';
import { GeofenceService } from '../geofence.service';

@Component({
  selector: 'app-geofence-list',
  templateUrl: './geofence-list.component.html',
  styleUrls: ['./geofence-list.component.scss']
})
export class GeofenceListComponent {
  searchTerm = '';
  readonly geofences$ = this.geofenceService.geofences$;

  constructor(private geofenceService: GeofenceService) {}

  filteredGeofences(geofences: Geofence[]): Geofence[] {
    const term = this.searchTerm.trim().toLowerCase();
    return geofences.filter((geofence) =>
      !term ||
      geofence.name.toLowerCase().includes(term) ||
      geofence.code.toLowerCase().includes(term) ||
      geofence.address.toLowerCase().includes(term)
    );
  }

  deleteGeofence(geofence: Geofence): void {
    if (confirm(`Delete ${geofence.name}? Related employee mappings will also be removed.`)) {
      this.geofenceService.deleteGeofence(geofence.id);
    }
  }

  trackByGeofenceId(_: number, geofence: Geofence): number {
    return geofence.id;
  }
}
