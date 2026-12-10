import { Component } from '@angular/core';
import { EmployeeService } from '../../employees/employee.service';

@Component({
  selector: 'app-employee-report',
  templateUrl: './employee-report.component.html',
  styleUrls: ['./employee-report.component.scss']
})
export class EmployeeReportComponent {
  readonly employees$ = this.employeeService.employees$;

  constructor(private employeeService: EmployeeService) {}
}
