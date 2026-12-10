import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'PeopleDesk';
  currentUser$ = this.authService.currentUser$;
  isLoginPage$ = this.router.events.pipe(
    filter((event): event is NavigationEnd => event instanceof NavigationEnd),
    map((event) => event.urlAfterRedirects.startsWith('/login')),
    startWith(this.router.url.startsWith('/login'))
  );

  activeMenu = 'employee';

  constructor(private authService: AuthService, private router: Router) {}

  toggleMenu(menu: string): void {
    this.activeMenu = this.activeMenu === menu ? '' : menu;
  }

  logout(): void {
    this.authService.logout();
  }
}
