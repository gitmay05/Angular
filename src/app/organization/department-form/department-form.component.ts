import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { take } from 'rxjs';
import { Department } from '../organization.model';
import { OrganizationService } from '../organization.service';

@Component({
  selector: 'app-department-form',
  templateUrl: './department-form.component.html',
  styleUrls: ['./department-form.component.scss']
})
export class DepartmentFormComponent implements OnInit {
  departmentId: number | null = null;
  pageTitle = 'Add Department';

  departmentForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    code: ['', Validators.required],
    head: ['', Validators.required],
    status: ['Active' as Department['status'], Validators.required]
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

    this.departmentId = id;
    this.pageTitle = 'Edit Department';
    this.organizationService.getDepartment(id).pipe(take(1)).subscribe((department) => {
      if (!department) {
        this.router.navigate(['/departments']);
        return;
      }

      this.departmentForm.patchValue(department);
    });
  }

  saveDepartment(): void {
    if (this.departmentForm.invalid) {
      this.departmentForm.markAllAsTouched();
      return;
    }

    const payload = this.departmentForm.getRawValue() as Omit<Department, 'id'>;

    if (this.departmentId) {
      this.organizationService.updateDepartment({ ...payload, id: this.departmentId });
    } else {
      this.organizationService.createDepartment(payload);
    }

    this.router.navigate(['/departments']);
  }
}
