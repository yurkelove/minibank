import { Routes } from '@angular/router';
import { Shell } from './core/layout/shell/shell';
import { authGuard, guestGuard } from './core/auth/auth.guards';

export const routes: Routes = [
  {
    path: 'login',
    title: 'Вход — MiniBank',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/login/login/login').then((m) => m.Login),
  },
  {
    path: '',
    component: Shell,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'Главная — MiniBank',
        loadComponent: () =>
          import('./features/dashboard/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'lab',
        loadComponent: () => import('./features/lab/lab/lab').then((m) => m.Lab),
      },
      {
        path: 'cards',
        children: [
          {
            path: '',
            title: 'Карты — MiniBank',
            loadComponent: () => import('./features/cards/cards/cards').then((m) => m.Cards),
          },
          {
            path: ':id',
            title: 'Карта — MiniBank',
            loadComponent: () =>
              import('./features/cards/card-details/card-details').then((m) => m.CardDetails),
          },
        ],
      },
      {
        path: 'history',
        title: 'История — MiniBank',
        loadComponent: () => import('./features/history/history/history').then((m) => m.History),
      },
      {
        path: 'transfer',
        title: 'Перевод — MiniBank',
        loadComponent: () =>
          import('./features/transfer/transfer/transfer').then((m) => m.Transfer),
      },
    ],
  },
  {
    path: '**',
    title: 'Не найдено — MiniBank',
    loadComponent: () => import('./core/not-found/not-found/not-found').then((m) => m.NotFound),
  },
];
