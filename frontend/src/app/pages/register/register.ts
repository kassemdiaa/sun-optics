import { Component } from '@angular/core';
import { Auth } from '../../service/auth';
import { ThemeService } from '../../service/theme';
import { LanguageService } from '../../service/language';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  showPassword = false;
  showConfirmPassword = false;
  address = {
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: ''
  };
  phoneNumber = '';

  constructor(
    private auth_services: Auth,
    public themeService: ThemeService,
    public langService: LanguageService,
    private router: Router
  ) { }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  register() {
    const data = {
      name: this.name,
      email: this.email,
      password: this.password,
      confirmPassword: this.confirmPassword,
      address: this.address,
      phoneNumber: this.phoneNumber
    };
    this.auth_services.register(data).subscribe({
      next: (res) => {
        console.log(res);
        this.router.navigate(['/verify-email'], { queryParams: { email: this.email } });
      },
      error: (err) => {
        console.log(err);
        alert(err.error?.message || "Registration failed");
      }
    });
  }
}
