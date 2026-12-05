import { inject } from '@angular/core';
import { CanActivateFn, CanDeactivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { ConfirmService } from '../confirm/confirm.service';

export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isLoggedIn()
    ? true
    : router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};

export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isLoggedIn() ? router.createUrlTree(['/']) : true;
};

export const unsavedChangesGuard: CanDeactivateFn<{ canLeave(): boolean }> = (component) =>
  component.canLeave() ||
  inject(ConfirmService).confirm({
    title: 'Уйти со страницы?',
    message: 'Введенные данные не сохраняться',
    confirmText: 'Уйти',
  });
