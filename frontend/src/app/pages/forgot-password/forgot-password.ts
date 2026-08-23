import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Auth } from '../../service/auth';
import { ThemeService } from '../../service/theme';
import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword {
  step: 1 | 2 = 1;
  email = '';
  otp = '';
  newPassword = '';
  confirmPassword = '';
  isLoading = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private authService: Auth,
    public themeService: ThemeService,
    public langService: LanguageService,
    private router: Router
  ) {}

  onRequestOtp() {
    this.successMessage = '';
    this.errorMessage = '';

    if (!this.email) {
      this.errorMessage = 'Please enter your email address.';
      return;
    }

    this.isLoading = true;
    this.authService.requestOtp(this.email).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.step = 2;
        this.successMessage = res.message || 'OTP code sent to your email. Please enter it below.';
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Failed to request OTP code. Make sure the email is registered.';
      }
    });
  }

  onResetPassword() {
    this.successMessage = '';
    this.errorMessage = '';

    if (!this.otp || !this.newPassword || !this.confirmPassword) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(this.newPassword)) {
      this.errorMessage = 'Password must be at least 8 characters long and contain at least one letter and one number.';
      return;
    }

    this.isLoading = true;
    this.authService.forgetPassword({
      email: this.email,
      otp: this.otp,
      newPassword: this.newPassword
    }).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.successMessage = res.message || 'Password reset successfully! Redirecting to login...';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Failed to reset password. Please check your OTP code.';
      }
    });
  }

  backToStep1() {
    this.step = 1;
    this.otp = '';
    this.newPassword = '';
    this.confirmPassword = '';
    this.successMessage = '';
    this.errorMessage = '';
  }
}
