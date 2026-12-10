import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { combineLatest, map, take } from 'rxjs';
import { EmployeeService } from '../../employees/employee.service';
import { EmployeeGeofencePayload, GeofenceStatus } from '../geofence.model';
import { GeofenceService } from '../geofence.service';

@Component({
  selector: 'app-employee-geofence-form',
  templateUrl: './employee-geofence-form.component.html',
  styleUrls: ['./employee-geofence-form.component.scss']
})
export class EmployeeGeofenceFormComponent implements OnInit {
  mappingId: number | null = null;
  pageTitle = 'Add Employee Geofence Mapping';
  statuses: GeofenceStatus[] = ['Active', 'Inactive'];
  readonly vm$ = combineLatest([this.employeeService.employees$, this.geofenceService.geofences$]).pipe(
    map(([employees, geofences]) => ({ employees, geofences }))
  );

  mappingForm = this.fb.group({
    employeeId: [101, Validators.required],
    geofenceId: [1, Validators.required],
    effectiveFrom: ['', Validators.required],
    effectiveTo: ['', Validators.required],
    shiftName: ['', Validators.required],
    status: ['Active' as GeofenceStatus, Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService,
    private geofenceService: GeofenceService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      return;
    }

    this.mappingId = id;
    this.pageTitle = 'Edit Employee Geofence Mapping';
    this.geofenceService.getMapping(id).pipe(take(1)).subscribe((mapping) => {
      if (!mapping) {
        this.router.navigate(['/employee-geofences']);
        return;
      }

      this.mappingForm.patchValue(mapping);
    });
  }

  saveMapping(): void {
    if (this.mappingForm.invalid) {
      this.mappingForm.markAllAsTouched();
      return;
    }

    const rawValue = this.mappingForm.getRawValue();
    const payload: EmployeeGeofencePayload = {
      employeeId: Number(rawValue.employeeId),
      geofenceId: Number(rawValue.geofenceId),
      effectiveFrom: rawValue.effectiveFrom ?? '',
      effectiveTo: rawValue.effectiveTo ?? '',
      shiftName: rawValue.shiftName ?? '',
      status: rawValue.status ?? 'Active'
    };

    if (this.mappingId) {
      this.geofenceService.updateMapping(this.mappingId, payload);
    } else {
      this.geofenceService.createMapping(payload);
    }

    this.router.navigate(['/employee-geofences']);
  }
}
