import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const revAuthGuard: CanActivateFn = (route, state) => {
  let router = inject(Router);
  let auth = inject(AuthService);
  if(auth.userData.getValue().iat !== 0) {
    router.navigate(['/home']);
    return false;
  } else {
    return true;
  }
};
