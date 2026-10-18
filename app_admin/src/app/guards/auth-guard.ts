import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // Get the JWT token from session storage
  const token = sessionStorage.getItem('travlr-token');

  // Redirect to login if no token exists
  if (!token) {
    return router.createUrlTree(['/login']);
  }

  try {
    // Read the JWT payload
    const payload = JSON.parse(atob(token.split('.')[1]));

    // Check whether the token has expired
    if (typeof payload.exp === 'number' &&
        payload.exp * 1000 > Date.now()) {
      return true;
    }
  } catch (error) {
    console.error('Invalid authentication token');
  }

  // Remove invalid or expired tokens
  sessionStorage.removeItem('travlr-token');

  return router.createUrlTree(['/login']);
};