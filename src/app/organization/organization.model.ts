export interface Department {
  id: number;
  name: string;
  code: string;
  head: string;
  status: 'Active' | 'Inactive';
}

export interface Designation {
  id: number;
  title: string;
  level: string;
  departmentId: number;
  status: 'Active' | 'Inactive';
}
