import { Component } from '@angular/core';
import { combineLatest, map } from 'rxjs';
import { EmployeeService } from '../employees/employee.service';
import { LocationService } from '../locations/location.service';
import { OrganizationService } from '../organization/organization.service';
import { UserService } from '../users/user.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  readonly vm$ = combineLatest([
    this.employeeService.employees$,
    this.userService.users$,
    this.organizationService.departments$,
    this.organizationService.designations$,
    this.locationService.countries$,
    this.locationService.states$,
    this.locationService.cities$
  ]).pipe(
    map(([employees, users, departments, designations, countries, states, cities]) => ({
      totalEmployees: employees.length,
      activeEmployees: employees.filter((employee) => employee.status === 'Active').length,
      users: users.length,
      departments: departments.length,
      designations: designations.length,
      countries: countries.length,
      states: states.length,
      cities: cities.length,
      monthlyPayroll: Math.round(employees.reduce((total, employee) => total + employee.salary, 0) / 12),
      recentEmployees: employees.slice(0, 5)
    }))
  );

  constructor(
    private employeeService: EmployeeService,
    private userService: UserService,
    private organizationService: OrganizationService,
    private locationService: LocationService
  ) {}
}
