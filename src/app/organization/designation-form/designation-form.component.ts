import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { take } from 'rxjs';
import { Designation } from '../organization.model';
import { OrganizationService } from '../organization.service';

@Component({
  selector: 'app-designation-form',
  templateUrl: './designation-form.component.html',
  styleUrls: ['./designation-form.component.scss']
})
export class DesignationFormComponent implements OnInit {
  designationId: number | null = null;
  pageTitle = 'Add Designation';
  readonly departments$ = this.organizationService.departments$;

  designationForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    level: ['', Validators.required],
    departmentId: [1, Validators.required],
    status: ['Active' as Designation['status'], Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private organizationService: OrganizationService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      return;
    }

    this.designationId = id;
    this.pageTitle = 'Edit Designation';
    this.organizationService.getDesignation(id).pipe(take(1)).subscribe((designation) => {
      if (!designation) {
        this.router.navigate(['/designations']);
        return;
      }

      this.designationForm.patchValue(designation);
    });
  }

  saveDesignation(): void {
    if (this.designationForm.invalid) {
      this.designationForm.markAllAsTouched();
      return;
    }

    const rawValue = this.designationForm.getRawValue();
    const payload: Omit<Designation, 'id'> = {
      title: rawValue.title ?? '',
      level: rawValue.level ?? '',
      departmentId: Number(rawValue.departmentId),
      status: rawValue.status ?? 'Active'
    };

    if (this.designationId) {
      this.organizationService.updateDesignation({ ...payload, id: this.designationId });
    } else {
      this.organizationService.createDesignation(payload);
    }

    this.router.navigate(['/designations']);
  }
}
