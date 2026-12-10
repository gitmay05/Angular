import { Component } from '@angular/core';
import { Department } from '../organization.model';
import { OrganizationService } from '../organization.service';

@Component({
  selector: 'app-department-list',
  templateUrl: './department-list.component.html',
  styleUrls: ['./department-list.component.scss']
})
export class DepartmentListComponent {
  searchTerm = '';
  readonly departments$ = this.organizationService.departments$;

  constructor(private organizationService: OrganizationService) {}

  filteredDepartments(departments: Department[]): Department[] {
    const term = this.searchTerm.trim().toLowerCase();
    return departments.filter((department) =>
      !term ||
      department.name.toLowerCase().includes(term) ||
      department.code.toLowerCase().includes(term) ||
      department.head.toLowerCase().includes(term)
    );
  }

  deleteDepartment(department: Department): void {
    if (confirm(`Delete ${department.name}? Related designations will also be removed.`)) {
      this.organizationService.deleteDepartment(department.id);
    }
  }

  trackByDepartmentId(_: number, department: Department): number {
    return department.id;
  }
}
