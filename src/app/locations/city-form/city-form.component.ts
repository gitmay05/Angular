import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { take } from 'rxjs';
import { City } from '../location.model';
import { LocationService } from '../location.service';

@Component({
  selector: 'app-city-form',
  templateUrl: './city-form.component.html',
  styleUrls: ['./city-form.component.scss']
})
export class CityFormComponent implements OnInit {
  cityId: number | null = null;
  pageTitle = 'Add City';
  readonly states$ = this.locationService.states$;
  readonly tiers: City['tier'][] = ['Tier 1', 'Tier 2', 'Tier 3'];

  cityForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    stateId: [1, Validators.required],
    tier: ['Tier 1' as City['tier'], Validators.required],
    status: ['Active' as City['status'], Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private locationService: LocationService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      return;
    }

    this.cityId = id;
    this.pageTitle = 'Edit City';
    this.locationService.getCity(id).pipe(take(1)).subscribe((city) => {
      if (!city) {
        this.router.navigate(['/cities']);
        return;
      }

      this.cityForm.patchValue(city);
    });
  }

  saveCity(): void {
    if (this.cityForm.invalid) {
      this.cityForm.markAllAsTouched();
      return;
    }

    const rawValue = this.cityForm.getRawValue();
    const payload: Omit<City, 'id'> = {
      name: rawValue.name ?? '',
      stateId: Number(rawValue.stateId),
      tier: rawValue.tier ?? 'Tier 1',
      status: rawValue.status ?? 'Active'
    };

    if (this.cityId) {
      this.locationService.updateCity({ ...payload, id: this.cityId });
    } else {
      this.locationService.createCity(payload);
    }

    this.router.navigate(['/cities']);
  }
}
