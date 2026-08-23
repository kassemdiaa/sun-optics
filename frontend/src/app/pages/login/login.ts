import { Component } from '@angular/core';
import { Auth } from '../../service/auth';
import { ThemeService } from '../../service/theme';
import { LanguageService } from '../../service/language';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';
  showPassword = false;
  errorMessage = '';

  constructor(
    private auth_services: Auth,
    public themeService: ThemeService,
    public langService: LanguageService,
    private router: Router
  ) { }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  login() {
    this.errorMessage = '';
    const data = {
      email: this.email,
      password: this.password
    };
    this.auth_services.login(data).subscribe({
      next: (res: any) => {
        this.auth_services.savetoken(res.token);
        localStorage.setItem('role', res.user.role); // Save role to localStorage
        console.log(res);
        this.router.navigate(['/']); // Redirect to home page (which updates the navbar)
      },
      error: (err) => {
        console.log(err);
        const msg = err.error?.message || "Login failed";
        this.errorMessage = msg;
        if (msg.includes('verify your email')) {
          this.router.navigate(['/verify-email'], { queryParams: { email: this.email } });
        }
      }
    });
  }
}
