import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { take } from 'rxjs';
import { Country } from '../location.model';
import { LocationService } from '../location.service';

@Component({
  selector: 'app-country-form',
  templateUrl: './country-form.component.html',
  styleUrls: ['./country-form.component.scss']
})
export class CountryFormComponent implements OnInit {
  countryId: number | null = null;
  pageTitle = 'Add Country';

  countryForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    code: ['', [Validators.required, Validators.maxLength(3)]],
    status: ['Active' as Country['status'], Validators.required]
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

    this.countryId = id;
    this.pageTitle = 'Edit Country';
    this.locationService.getCountry(id).pipe(take(1)).subscribe((country) => {
      if (!country) {
        this.router.navigate(['/countries']);
        return;
      }

      this.countryForm.patchValue(country);
    });
  }

  saveCountry(): void {
    if (this.countryForm.invalid) {
      this.countryForm.markAllAsTouched();
      return;
    }

    const payload = this.countryForm.getRawValue() as Omit<Country, 'id'>;

    if (this.countryId) {
      this.locationService.updateCountry({ ...payload, id: this.countryId });
    } else {
      this.locationService.createCountry(payload);
    }

    this.router.navigate(['/countries']);
  }
}
