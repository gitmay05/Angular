import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Department, Designation } from './organization.model';

const DEPARTMENT_KEY = 'peopledesk-departments';
const DESIGNATION_KEY = 'peopledesk-designations';

@Injectable({
  providedIn: 'root'
})
export class OrganizationService {
  private readonly departmentsSubject = new BehaviorSubject<Department[]>(this.load(DEPARTMENT_KEY, [
    { id: 1, name: 'Engineering', code: 'ENG', head: 'Priya Nair', status: 'Active' },
    { id: 2, name: 'Human Resources', code: 'HR', head: 'Anita Rao', status: 'Active' },
    { id: 3, name: 'Finance', code: 'FIN', head: 'Vikram Mehta', status: 'Active' }
  ]));

  private readonly designationsSubject = new BehaviorSubject<Designation[]>(this.load(DESIGNATION_KEY, [
    { id: 1, title: 'Frontend Engineer', level: 'L2', departmentId: 1, status: 'Active' },
    { id: 2, title: 'HR Business Partner', level: 'L3', departmentId: 2, status: 'Active' },
    { id: 3, title: 'Finance Analyst', level: 'L2', departmentId: 3, status: 'Active' }
  ]));

  readonly departments$ = this.departmentsSubject.asObservable();
  readonly designations$ = this.designationsSubject.asObservable();

  getDepartment(id: number): Observable<Department | undefined> {
    return this.departments$.pipe(map((departments) => departments.find((department) => department.id === id)));
  }

  createDepartment(department: Omit<Department, 'id'>): void {
    const departments = this.departmentsSubject.value;
    this.setDepartments([{ ...department, id: this.nextId(departments) }, ...departments]);
  }

  updateDepartment(department: Department): void {
    this.setDepartments(this.departmentsSubject.value.map((item) => item.id === department.id ? department : item));
  }

  deleteDepartment(id: number): void {
    this.setDepartments(this.departmentsSubject.value.filter((department) => department.id !== id));
    this.setDesignations(this.designationsSubject.value.filter((designation) => designation.departmentId !== id));
  }

  getDesignation(id: number): Observable<Designation | undefined> {
    return this.designations$.pipe(map((designations) => designations.find((designation) => designation.id === id)));
  }

  createDesignation(designation: Omit<Designation, 'id'>): void {
    const designations = this.designationsSubject.value;
    this.setDesignations([{ ...designation, id: this.nextId(designations) }, ...designations]);
  }

  updateDesignation(designation: Designation): void {
    this.setDesignations(this.designationsSubject.value.map((item) => item.id === designation.id ? designation : item));
  }

  deleteDesignation(id: number): void {
    this.setDesignations(this.designationsSubject.value.filter((designation) => designation.id !== id));
  }

  private setDepartments(departments: Department[]): void {
    this.departmentsSubject.next(departments);
    localStorage.setItem(DEPARTMENT_KEY, JSON.stringify(departments));
  }

  private setDesignations(designations: Designation[]): void {
    this.designationsSubject.next(designations);
    localStorage.setItem(DESIGNATION_KEY, JSON.stringify(designations));
  }

  private load<T>(key: string, fallback: T[]): T[] {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) as T[] : fallback;
  }

  private nextId(items: Array<{ id: number }>): number {
    return items.reduce((highestId, item) => Math.max(highestId, item.id), 0) + 1;
  }
}
