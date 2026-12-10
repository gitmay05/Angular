import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { take } from 'rxjs';
import { State } from '../location.model';
import { LocationService } from '../location.service';

@Component({
  selector: 'app-state-form',
  templateUrl: './state-form.component.html',
  styleUrls: ['./state-form.component.scss']
})
export class StateFormComponent implements OnInit {
  stateId: number | null = null;
  pageTitle = 'Add State';
  readonly countries$ = this.locationService.countries$;

  stateForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    countryId: [1, Validators.required],
    gstCode: ['', Validators.required],
    status: ['Active' as State['status'], Validators.required]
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

    this.stateId = id;
    this.pageTitle = 'Edit State';
    this.locationService.getState(id).pipe(take(1)).subscribe((state) => {
      if (!state) {
        this.router.navigate(['/states']);
        return;
      }

      this.stateForm.patchValue(state);
    });
  }

  saveState(): void {
    if (this.stateForm.invalid) {
      this.stateForm.markAllAsTouched();
      return;
    }

    const rawValue = this.stateForm.getRawValue();
    const payload: Omit<State, 'id'> = {
      name: rawValue.name ?? '',
      countryId: Number(rawValue.countryId),
      gstCode: rawValue.gstCode ?? '',
      status: rawValue.status ?? 'Active'
    };

    if (this.stateId) {
      this.locationService.updateState({ ...payload, id: this.stateId });
    } else {
      this.locationService.createState(payload);
    }

    this.router.navigate(['/states']);
  }
}
