import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, take } from 'rxjs';
import { Employee, EmployeePayload, EmployeeStatus } from './employee.model';

const STORAGE_KEY = 'peopledesk-employees';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  readonly departments = ['Engineering', 'Product', 'Design', 'Human Resources', 'Sales', 'Finance'];
  readonly statuses: EmployeeStatus[] = ['Active', 'On Leave', 'Probation', 'Inactive'];

  private readonly employeesSubject = new BehaviorSubject<Employee[]>(this.loadEmployees());
  readonly employees$ = this.employeesSubject.asObservable();

  constructor(private http: HttpClient) {
    this.seedEmployees();
  }

  getEmployee(id: number): Observable<Employee | undefined> {
    return this.employees$.pipe(
      map((employees) => employees.find((employee) => employee.id === id))
    );
  }

  createEmployee(payload: EmployeePayload): void {
    const employees = this.employeesSubject.value;
    const employee: Employee = {
      ...payload,
      id: this.nextEmployeeId(employees),
      avatar: this.createAvatar(payload.name)
    };

    this.setEmployees([employee, ...employees]);
  }

  updateEmployee(id: number, payload: EmployeePayload): void {
    const employees = this.employeesSubject.value.map((employee) => {
      if (employee.id !== id) {
        return employee;
      }

      return {
        ...employee,
        ...payload,
        avatar: this.createAvatar(payload.name)
      };
    });

    this.setEmployees(employees);
  }

  deleteEmployee(id: number): void {
    this.setEmployees(this.employeesSubject.value.filter((employee) => employee.id !== id));
  }

  private setEmployees(employees: Employee[]): void {
    this.employeesSubject.next(employees);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
  }

  private loadEmployees(): Employee[] {
    const savedEmployees = localStorage.getItem(STORAGE_KEY);

    if (savedEmployees) {
      return JSON.parse(savedEmployees) as Employee[];
    }

    return [];
  }

  private seedEmployees(): void {
    if (this.employeesSubject.value.length) {
      return;
    }

    this.http.get<Employee[]>('assets/data/employees.json').pipe(take(1)).subscribe((employees) => {
      this.setEmployees(employees);
    });
  }

  private nextEmployeeId(employees: Employee[]): number {
    return employees.reduce((highestId, employee) => Math.max(highestId, employee.id), 100) + 1;
  }

  private createAvatar(name: string): string {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('') || 'EM';
  }
}
