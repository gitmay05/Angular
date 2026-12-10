import { Component } from '@angular/core';
import { map } from 'rxjs';
import { EmployeeService } from '../../employees/employee.service';

@Component({
  selector: 'app-payroll-report',
  templateUrl: './payroll-report.component.html',
  styleUrls: ['./payroll-report.component.scss']
})
export class PayrollReportComponent {
  readonly vm$ = this.employeeService.employees$.pipe(
    map((employees) => ({
      employees,
      annualPayroll: employees.reduce((total, employee) => total + employee.salary, 0),
      monthlyPayroll: Math.round(employees.reduce((total, employee) => total + employee.salary, 0) / 12)
    }))
  );

  constructor(private employeeService: EmployeeService) {}
}
