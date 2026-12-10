import { Component } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Employee } from '../employee.model';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss']
})
export class EmployeeListComponent {
  searchTerm = '';
  departmentFilter = 'All';
  statusFilter = 'All';

  readonly departments = this.employeeService.departments;
  readonly statuses = this.employeeService.statuses;
  readonly employees$ = this.employeeService.employees$;
  readonly activeCount$ = this.employees$.pipe(
    map((employees) => employees.filter((employee) => employee.status === 'Active').length)
  );
  readonly monthlyPayroll$ = this.employees$.pipe(
    map((employees) => Math.round(employees.reduce((total, employee) => total + employee.salary, 0) / 12))
  );
  readonly averageTenure$ = this.employees$.pipe(
    map((employees) => this.calculateAverageTenure(employees))
  );

  constructor(private employeeService: EmployeeService) {}

  filteredEmployees(employees: Employee[]): Employee[] {
    const term = this.searchTerm.trim().toLowerCase();

    return employees.filter((employee) => {
      const matchesSearch = !term ||
        employee.name.toLowerCase().includes(term) ||
        employee.role.toLowerCase().includes(term) ||
        employee.email.toLowerCase().includes(term);
      const matchesDepartment = this.departmentFilter === 'All' || employee.department === this.departmentFilter;
      const matchesStatus = this.statusFilter === 'All' || employee.status === this.statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }

  deleteEmployee(employee: Employee): void {
    const shouldDelete = confirm(`Delete ${employee.name} from employee records?`);

    if (shouldDelete) {
      this.employeeService.deleteEmployee(employee.id);
    }
  }

  trackByEmployeeId(_: number, employee: Employee): number {
    return employee.id;
  }

  private calculateAverageTenure(employees: Employee[]): string {
    if (!employees.length) {
      return '0 yrs';
    }

    const now = new Date();
    const totalMonths = employees.reduce((total, employee) => {
      const joined = new Date(employee.joiningDate);
      return total + ((now.getFullYear() - joined.getFullYear()) * 12 + now.getMonth() - joined.getMonth());
    }, 0);

    return `${(totalMonths / employees.length / 12).toFixed(1)} yrs`;
  }
}
