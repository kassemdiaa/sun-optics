import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Auth } from '../../service/auth';
import { ThemeService } from '../../service/theme';
import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './verify-email.html',
  styleUrl: './verify-email.css',
})
export class VerifyEmail implements OnInit {
  email = '';
  otp = '';
  isVerifying = false;
  isSendingOtp = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private authService: Auth,
    public themeService: ThemeService,
    public langService: LanguageService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const emailParam = this.route.snapshot.queryParamMap.get('email');
    if (emailParam) {
      this.email = emailParam;
    }
  }

  onVerifyEmail() {
    this.successMessage = '';
    this.errorMessage = '';

    if (!this.email || !this.otp) {
      this.errorMessage = 'Please enter both email and verification code.';
      return;
    }

    this.isVerifying = true;
    this.authService.verifyEmail({ email: this.email, otp: this.otp }).subscribe({
      next: (res: any) => {
        this.isVerifying = false;
        this.successMessage = res.message || 'Email verified successfully! Redirecting to login...';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (err) => {
        this.isVerifying = false;
        this.errorMessage = err.error?.message || 'Verification failed. Please check your OTP code.';
      }
    });
  }

  onResendOtp() {
    this.successMessage = '';
    this.errorMessage = '';

    if (!this.email) {
      this.errorMessage = 'Please provide your email address to resend OTP.';
      return;
    }

    this.isSendingOtp = true;
    this.authService.requestOtp(this.email).subscribe({
      next: (res: any) => {
        this.isSendingOtp = false;
        this.successMessage = res.message || 'A new verification code has been sent to your email.';
      },
      error: (err) => {
        this.isSendingOtp = false;
        this.errorMessage = err.error?.message || 'Failed to send OTP code. Please try again.';
      }
    });
  }
}
