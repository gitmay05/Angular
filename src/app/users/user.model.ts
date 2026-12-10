export type UserRole = 'Admin' | 'HR Manager' | 'Payroll User' | 'Viewer';
export type UserStatus = 'Active' | 'Inactive';

export interface AppUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  lastLogin: string;
}

export type UserPayload = Omit<AppUser, 'id'>;
