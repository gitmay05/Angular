import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

const AUTH_KEY = 'peopledesk-auth-user';

export interface AuthUser {
  name: string;
  email: string;
  role: string;
  initials: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly currentUserSubject = new BehaviorSubject<AuthUser | null>(this.loadUser());
  readonly currentUser$ = this.currentUserSubject.asObservable();

  constructor(private router: Router) {}

  get isLoggedIn(): boolean {
    return !!this.currentUserSubject.value;
  }

  login(email: string, password: string): boolean {
    if (!email || !password) {
      return false;
    }

    const user: AuthUser = {
      name: 'Prince Srivastava',
      email,
      role: 'System Admin',
      initials: 'PS'
    };

    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    this.currentUserSubject.next(user);
    return true;
  }

  logout(): void {
    localStorage.removeItem(AUTH_KEY);
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  private loadUser(): AuthUser | null {
    const savedUser = localStorage.getItem(AUTH_KEY);
    return savedUser ? JSON.parse(savedUser) as AuthUser : null;
  }
}
