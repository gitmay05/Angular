import { Component } from '@angular/core';
import { combineLatest, map } from 'rxjs';
import { Department, Designation } from '../organization.model';
import { OrganizationService } from '../organization.service';

@Component({
  selector: 'app-designation-list',
  templateUrl: './designation-list.component.html',
  styleUrls: ['./designation-list.component.scss']
})
export class DesignationListComponent {
  searchTerm = '';
  readonly vm$ = combineLatest([this.organizationService.designations$, this.organizationService.departments$]).pipe(
    map(([designations, departments]) => ({ designations, departments }))
  );

  constructor(private organizationService: OrganizationService) {}

  departmentName(departments: Department[], departmentId: number): string {
    return departments.find((department) => department.id === departmentId)?.name ?? 'Unknown';
  }

  filteredDesignations(designations: Designation[]): Designation[] {
    const term = this.searchTerm.trim().toLowerCase();
    return designations.filter((designation) =>
      !term ||
      designation.title.toLowerCase().includes(term) ||
      designation.level.toLowerCase().includes(term)
    );
  }

  deleteDesignation(designation: Designation): void {
    if (confirm(`Delete ${designation.title}?`)) {
      this.organizationService.deleteDesignation(designation.id);
    }
  }

  trackByDesignationId(_: number, designation: Designation): number {
    return designation.id;
  }
}
