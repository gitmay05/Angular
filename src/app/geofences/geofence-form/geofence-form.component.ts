import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { take } from 'rxjs';
import { GeofencePayload, GeofenceStatus } from '../geofence.model';
import { GeofenceService } from '../geofence.service';

@Component({
  selector: 'app-geofence-form',
  templateUrl: './geofence-form.component.html',
  styleUrls: ['./geofence-form.component.scss']
})
export class GeofenceFormComponent implements OnInit {
  geofenceId: number | null = null;
  pageTitle = 'Add Geofence';
  statuses: GeofenceStatus[] = ['Active', 'Inactive'];

  geofenceForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    code: ['', Validators.required],
    latitude: [0, [Validators.required, Validators.min(-90), Validators.max(90)]],
    longitude: [0, [Validators.required, Validators.min(-180), Validators.max(180)]],
    radiusMeters: [100, [Validators.required, Validators.min(25)]],
    address: ['', Validators.required],
    status: ['Active' as GeofenceStatus, Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private geofenceService: GeofenceService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      return;
    }

    this.geofenceId = id;
    this.pageTitle = 'Edit Geofence';
    this.geofenceService.getGeofence(id).pipe(take(1)).subscribe((geofence) => {
      if (!geofence) {
        this.router.navigate(['/geofences']);
        return;
      }

      this.geofenceForm.patchValue(geofence);
    });
  }

  saveGeofence(): void {
    if (this.geofenceForm.invalid) {
      this.geofenceForm.markAllAsTouched();
      return;
    }

    const rawValue = this.geofenceForm.getRawValue();
    const payload: GeofencePayload = {
      name: rawValue.name ?? '',
      code: rawValue.code ?? '',
      latitude: Number(rawValue.latitude),
      longitude: Number(rawValue.longitude),
      radiusMeters: Number(rawValue.radiusMeters),
      address: rawValue.address ?? '',
      status: rawValue.status ?? 'Active'
    };

    if (this.geofenceId) {
      this.geofenceService.updateGeofence(this.geofenceId, payload);
    } else {
      this.geofenceService.createGeofence(payload);
    }

    this.router.navigate(['/geofences']);
  }
}
