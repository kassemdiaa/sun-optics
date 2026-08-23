import { Component, ChangeDetectorRef } from '@angular/core';
import { Auth } from '../../service/auth';
import { LanguageService } from '../../service/language';
import { ThemeService } from '../../service/theme';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  constructor(
    private authService: Auth,
    public langService: LanguageService,
    public themeService: ThemeService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  isLoggedIn(): boolean {
    return this.authService.islogin();
  }

  isAdmin(): boolean {
    return this.isLoggedIn() && localStorage.getItem('role') === 'admin';
  }

  logout() {
    this.authService.logout().subscribe({
      next: () => {
        localStorage.removeItem('role');
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Logout error:', err);
        // Fallback: clear storage and route anyway
        localStorage.removeItem('role');
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
      }
    });
  }
}
