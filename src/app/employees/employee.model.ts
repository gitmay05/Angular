export type EmployeeStatus = 'Active' | 'On Leave' | 'Probation' | 'Inactive';

export interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  location: string;
  joiningDate: string;
  salary: number;
  status: EmployeeStatus;
  manager: string;
  avatar: string;
}

export type EmployeePayload = Omit<Employee, 'id' | 'avatar'>;
