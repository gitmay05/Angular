import { Component } from '@angular/core';
import { combineLatest, map } from 'rxjs';
import { Employee } from '../../employees/employee.model';
import { EmployeeService } from '../../employees/employee.service';
import { EmployeeGeofenceMapping, Geofence } from '../geofence.model';
import { GeofenceService } from '../geofence.service';

@Component({
  selector: 'app-employee-geofence-list',
  templateUrl: './employee-geofence-list.component.html',
  styleUrls: ['./employee-geofence-list.component.scss']
})
export class EmployeeGeofenceListComponent {
  searchTerm = '';
  readonly vm$ = combineLatest([
    this.geofenceService.mappings$,
    this.employeeService.employees$,
    this.geofenceService.geofences$
  ]).pipe(
    map(([mappings, employees, geofences]) => ({ mappings, employees, geofences }))
  );

  constructor(
    private geofenceService: GeofenceService,
    private employeeService: EmployeeService
  ) {}

  employeeName(employees: Employee[], employeeId: number): string {
    return employees.find((employee) => employee.id === employeeId)?.name ?? 'Unknown Employee';
  }

  geofenceName(geofences: Geofence[], geofenceId: number): string {
    return geofences.find((geofence) => geofence.id === geofenceId)?.name ?? 'Unknown Geofence';
  }

  filteredMappings(mappings: EmployeeGeofenceMapping[], employees: Employee[], geofences: Geofence[]): EmployeeGeofenceMapping[] {
    const term = this.searchTerm.trim().toLowerCase();
    return mappings.filter((mapping) => {
      const employeeName = this.employeeName(employees, mapping.employeeId).toLowerCase();
      const geofenceName = this.geofenceName(geofences, mapping.geofenceId).toLowerCase();
      return !term || employeeName.includes(term) || geofenceName.includes(term) || mapping.shiftName.toLowerCase().includes(term);
    });
  }

  deleteMapping(mapping: EmployeeGeofenceMapping): void {
    if (confirm('Delete this employee geofence mapping?')) {
      this.geofenceService.deleteMapping(mapping.id);
    }
  }

  trackByMappingId(_: number, mapping: EmployeeGeofenceMapping): number {
    return mapping.id;
  }
}
