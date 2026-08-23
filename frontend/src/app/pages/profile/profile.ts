import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProfileService } from '../../service/profile';
import { Auth } from '../../service/auth';
import { ProfileModel } from '../../models/profileModel';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  profile: ProfileModel | null = null;
  isUpdating = false;

  // Reset password fields
  oldPassword = '';
  newPassword = '';
  confirmPassword = '';
  isResettingPassword = false;
  passwordSuccessMsg = '';
  passwordErrorMsg = '';

  constructor(
    private profileService: ProfileService,
    private authService: Auth,
    private cdr: ChangeDetectorRef,
    public langService: LanguageService
  ) { }

  ngOnInit(): void {
    this.showMyProfile();
  }

  showMyProfile() {
    this.profileService.showProfile().subscribe({
      next: (data) => {
        this.profile = data;
        // Safeguard against missing address fields to prevent UI null pointer crashes
        if (!this.profile.address) {
          this.profile.address = {};
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  updateMyProfile() {
    if (!this.profile) return;
    
    this.isUpdating = true;
    
    // Prepare data to send (extracting necessary fields)
    const updateData = {
      name: this.profile.name,
      email: this.profile.email,
      phoneNumber: this.profile.phoneNumber,
      address: this.profile.address
    };

    this.profileService.updateProfile(updateData).subscribe({
      next: (data) => {
        this.isUpdating = false;
        alert("Profile updated successfully!");
        this.showMyProfile();
      },
      error: (err) => {
        this.isUpdating = false;
        console.log(err);
        alert(err.error?.message || "Failed to update profile.");
      }
    });
  }

  resetPassword() {
    this.passwordSuccessMsg = '';
    this.passwordErrorMsg = '';

    if (!this.oldPassword || !this.newPassword || !this.confirmPassword) {
      this.passwordErrorMsg = 'Please fill in all password fields.';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.passwordErrorMsg = 'New passwords do not match.';
      return;
    }

    const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(this.newPassword)) {
      this.passwordErrorMsg = 'Password must be at least 8 characters long and contain at least one letter and one number.';
      return;
    }

    this.isResettingPassword = true;
    this.authService.resetPassword({
      oldPassword: this.oldPassword,
      newPassword: this.newPassword
    }).subscribe({
      next: (res: any) => {
        this.isResettingPassword = false;
        this.passwordSuccessMsg = res.message || 'Password reset successfully!';
        this.oldPassword = '';
        this.newPassword = '';
        this.confirmPassword = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.isResettingPassword = false;
        this.passwordErrorMsg = err.error?.message || 'Failed to reset password.';
        this.cdr.detectChanges();
      }
    });
  }
}
