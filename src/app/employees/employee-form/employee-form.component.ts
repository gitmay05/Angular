import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { take } from 'rxjs';
import { EmployeePayload, EmployeeStatus } from '../employee.model';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent implements OnInit {
  readonly departments = this.employeeService.departments;
  readonly statuses = this.employeeService.statuses;
  employeeId: number | null = null;
  pageTitle = 'Add Employee';

  employeeForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    role: ['', Validators.required],
    department: ['Engineering', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    location: ['', Validators.required],
    joiningDate: ['', Validators.required],
    salary: [750000, [Validators.required, Validators.min(100000)]],
    status: ['Active' as EmployeeStatus, Validators.required],
    manager: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      return;
    }

    this.employeeId = id;
    this.pageTitle = 'Edit Employee';

    this.employeeService.getEmployee(id).pipe(take(1)).subscribe((employee) => {
      if (!employee) {
        this.router.navigate(['/employees']);
        return;
      }

      this.employeeForm.patchValue(employee);
    });
  }

  saveEmployee(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const payload = this.employeeForm.getRawValue() as EmployeePayload;

    if (this.employeeId) {
      this.employeeService.updateEmployee(this.employeeId, payload);
    } else {
      this.employeeService.createEmployee(payload);
    }

    this.router.navigate(['/employees']);
  }
}
