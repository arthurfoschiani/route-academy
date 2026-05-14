import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout.component';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    data: { breadcrumb: 'Admin' },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./admin-home/admin-home.component').then(m => m.AdminHomeComponent),
        title: 'Painel Admin',
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./users/admin-users.component').then(m => m.AdminUsersComponent),
        title: 'Usuários',
        data: { breadcrumb: 'Usuários' },
      },
      {
        path: 'analytics',
        loadComponent: () =>
          import('./analytics/admin-analytics.component').then(m => m.AdminAnalyticsComponent),
        title: 'Analytics',
        data: { breadcrumb: 'Analytics' },
      },
    ],
  },
];
