import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { AppUser, UserPayload, UserRole, UserStatus } from './user.model';

const STORAGE_KEY = 'peopledesk-users';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  readonly roles: UserRole[] = ['Admin', 'HR Manager', 'Payroll User', 'Viewer'];
  readonly statuses: UserStatus[] = ['Active', 'Inactive'];

  private readonly usersSubject = new BehaviorSubject<AppUser[]>(this.loadUsers());
  readonly users$ = this.usersSubject.asObservable();

  getUser(id: number): Observable<AppUser | undefined> {
    return this.users$.pipe(map((users) => users.find((user) => user.id === id)));
  }

  createUser(payload: UserPayload): void {
    const users = this.usersSubject.value;
    this.setUsers([{ ...payload, id: this.nextUserId(users) }, ...users]);
  }

  updateUser(id: number, payload: UserPayload): void {
    this.setUsers(this.usersSubject.value.map((user) => user.id === id ? { ...payload, id } : user));
  }

  deleteUser(id: number): void {
    this.setUsers(this.usersSubject.value.filter((user) => user.id !== id));
  }

  private setUsers(users: AppUser[]): void {
    this.usersSubject.next(users);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }

  private loadUsers(): AppUser[] {
    const savedUsers = localStorage.getItem(STORAGE_KEY);

    if (savedUsers) {
      return JSON.parse(savedUsers) as AppUser[];
    }

    return [
      { id: 1, name: 'Priya Nair', email: 'priya.nair@peopledesk.test', role: 'Admin', status: 'Active', lastLogin: '2026-04-29' },
      { id: 2, name: 'Rahul Bose', email: 'rahul.bose@peopledesk.test', role: 'HR Manager', status: 'Active', lastLogin: '2026-04-28' },
      { id: 3, name: 'Vikram Mehta', email: 'vikram.mehta@peopledesk.test', role: 'Payroll User', status: 'Inactive', lastLogin: '2026-04-12' }
    ];
  }

  private nextUserId(users: AppUser[]): number {
    return users.reduce((highestId, user) => Math.max(highestId, user.id), 0) + 1;
  }
}
