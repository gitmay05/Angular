import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';
import { LoginComponent } from './auth/login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { EmployeeFormComponent } from './employees/employee-form/employee-form.component';
import { EmployeeListComponent } from './employees/employee-list/employee-list.component';
import { EmployeeGeofenceFormComponent } from './geofences/employee-geofence-form/employee-geofence-form.component';
import { EmployeeGeofenceListComponent } from './geofences/employee-geofence-list/employee-geofence-list.component';
import { GeofenceFormComponent } from './geofences/geofence-form/geofence-form.component';
import { GeofenceListComponent } from './geofences/geofence-list/geofence-list.component';
import { CityListComponent } from './locations/city-list/city-list.component';
import { CityFormComponent } from './locations/city-form/city-form.component';
import { CountryFormComponent } from './locations/country-form/country-form.component';
import { CountryListComponent } from './locations/country-list/country-list.component';
import { StateFormComponent } from './locations/state-form/state-form.component';
import { StateListComponent } from './locations/state-list/state-list.component';
import { DepartmentFormComponent } from './organization/department-form/department-form.component';
import { DepartmentListComponent } from './organization/department-list/department-list.component';
import { DesignationFormComponent } from './organization/designation-form/designation-form.component';
import { DesignationListComponent } from './organization/designation-list/designation-list.component';
import { EmployeeReportComponent } from './reports/employee-report/employee-report.component';
import { PayrollReportComponent } from './reports/payroll-report/payroll-report.component';
import { UserFormComponent } from './users/user-form/user-form.component';
import { UserListComponent } from './users/user-list/user-list.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'employees', component: EmployeeListComponent, canActivate: [AuthGuard] },
  { path: 'employees/new', component: EmployeeFormComponent, canActivate: [AuthGuard] },
  { path: 'employees/:id/edit', component: EmployeeFormComponent, canActivate: [AuthGuard] },
  { path: 'geofences', component: GeofenceListComponent, canActivate: [AuthGuard] },
  { path: 'geofences/new', component: GeofenceFormComponent, canActivate: [AuthGuard] },
  { path: 'geofences/:id/edit', component: GeofenceFormComponent, canActivate: [AuthGuard] },
  { path: 'employee-geofences', component: EmployeeGeofenceListComponent, canActivate: [AuthGuard] },
  { path: 'employee-geofences/new', component: EmployeeGeofenceFormComponent, canActivate: [AuthGuard] },
  { path: 'employee-geofences/:id/edit', component: EmployeeGeofenceFormComponent, canActivate: [AuthGuard] },
  { path: 'users', component: UserListComponent, canActivate: [AuthGuard] },
  { path: 'users/new', component: UserFormComponent, canActivate: [AuthGuard] },
  { path: 'users/:id/edit', component: UserFormComponent, canActivate: [AuthGuard] },
  { path: 'departments', component: DepartmentListComponent, canActivate: [AuthGuard] },
  { path: 'departments/new', component: DepartmentFormComponent, canActivate: [AuthGuard] },
  { path: 'departments/:id/edit', component: DepartmentFormComponent, canActivate: [AuthGuard] },
  { path: 'designations', component: DesignationListComponent, canActivate: [AuthGuard] },
  { path: 'designations/new', component: DesignationFormComponent, canActivate: [AuthGuard] },
  { path: 'designations/:id/edit', component: DesignationFormComponent, canActivate: [AuthGuard] },
  { path: 'countries', component: CountryListComponent, canActivate: [AuthGuard] },
  { path: 'countries/new', component: CountryFormComponent, canActivate: [AuthGuard] },
  { path: 'countries/:id/edit', component: CountryFormComponent, canActivate: [AuthGuard] },
  { path: 'states', component: StateListComponent, canActivate: [AuthGuard] },
  { path: 'states/new', component: StateFormComponent, canActivate: [AuthGuard] },
  { path: 'states/:id/edit', component: StateFormComponent, canActivate: [AuthGuard] },
  { path: 'cities', component: CityListComponent, canActivate: [AuthGuard] },
  { path: 'cities/new', component: CityFormComponent, canActivate: [AuthGuard] },
  { path: 'cities/:id/edit', component: CityFormComponent, canActivate: [AuthGuard] },
  { path: 'reports/employees', component: EmployeeReportComponent, canActivate: [AuthGuard] },
  { path: 'reports/payroll', component: PayrollReportComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: 'dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
