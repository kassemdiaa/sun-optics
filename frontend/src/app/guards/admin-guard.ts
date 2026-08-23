import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../service/auth';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(Auth);
  const router = inject(Router);
  // 1. Get the role from localStorage
  const userRole = localStorage.getItem('role');
  // 2. Check if user is logged in AND is an administrator
  if (authService.islogin() && userRole === 'admin') {
    return true; // Allow access to the route
  }
  // 3. If not an admin, redirect them to the home page
  router.navigate(['/']);
  return false;
};
