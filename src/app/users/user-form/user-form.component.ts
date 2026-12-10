import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { take } from 'rxjs';
import { UserPayload, UserRole, UserStatus } from '../user.model';
import { UserService } from '../user.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  readonly roles = this.userService.roles;
  readonly statuses = this.userService.statuses;
  userId: number | null = null;
  pageTitle = 'Add User';

  userForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    role: ['Viewer' as UserRole, Validators.required],
    status: ['Active' as UserStatus, Validators.required],
    lastLogin: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      return;
    }

    this.userId = id;
    this.pageTitle = 'Edit User';
    this.userService.getUser(id).pipe(take(1)).subscribe((user) => {
      if (!user) {
        this.router.navigate(['/users']);
        return;
      }

      this.userForm.patchValue(user);
    });
  }

  saveUser(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const payload = this.userForm.getRawValue() as UserPayload;

    if (this.userId) {
      this.userService.updateUser(this.userId, payload);
    } else {
      this.userService.createUser(payload);
    }

    this.router.navigate(['/users']);
  }
}
