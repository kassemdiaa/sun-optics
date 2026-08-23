import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { DashboardService } from '../../service/dashboard';
import { UserModel } from '../../models/userModel';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { LanguageService } from '../../service/language';

@Component({
  selector: 'app-user-manegment',
  imports: [CommonModule, RouterLink],
  templateUrl: './user-manegment.html',
  styleUrl: './user-manegment.css',
})
export class UserManegment implements OnInit {
  users: UserModel[] = [];
  isLoading = true;

  constructor(
    private adminService: DashboardService,
    private cdr: ChangeDetectorRef,
    public langService: LanguageService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.adminService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to fetch users:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  toggleBlock(user: UserModel): void {
    const action = user.isBlocked 
      ? this.adminService.unblockUser(user._id)
      : this.adminService.blockUser(user._id);

    action.subscribe({
      next: () => {
        this.loadUsers();
      },
      error: (err) => {
        console.error('Failed to toggle block state:', err);
      }
    });
  }

  toggleRole(user: UserModel): void {
    const action = user.role === 'admin'
      ? this.adminService.downgradeUser(user._id)
      : this.adminService.upgradeUser(user._id);

    action.subscribe({
      next: () => {
        this.loadUsers();
      },
      error: (err) => {
        console.error('Failed to toggle user role:', err);
      }
    });
  }
}
