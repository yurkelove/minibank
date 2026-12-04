import { Routes } from '@angular/router';
import { Shell } from './core/layout/shell/shell';

export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'Главная — MiniBank',
        loadComponent: () =>
          import('./features/dashboard/dashboard/dashboard').then((m) => m.Dashboard),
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
