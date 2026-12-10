import { Component } from '@angular/core';
import { AppUser } from '../user.model';
import { UserService } from '../user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent {
  searchTerm = '';
  readonly users$ = this.userService.users$;

  constructor(private userService: UserService) {}

  filteredUsers(users: AppUser[]): AppUser[] {
    const term = this.searchTerm.trim().toLowerCase();

    return users.filter((user) =>
      !term ||
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.role.toLowerCase().includes(term)
    );
  }

  deleteUser(user: AppUser): void {
    if (confirm(`Delete user ${user.name}?`)) {
      this.userService.deleteUser(user.id);
    }
  }

  trackByUserId(_: number, user: AppUser): number {
    return user.id;
  }
}
