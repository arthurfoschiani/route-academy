import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/role.guard';
import { unsavedChangesGuard } from './core/guards/unsaved-changes.guard';
import { profileResolver } from './core/resolvers/profile.resolver';

export const routes: Routes = [
  // Redirect raiz
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },

  // Página pública
  {
    path: 'home',
    loadComponent: () =>
      import('./features/home/home.component').then(m => m.HomeComponent),
    title: 'Início',
    data: { breadcrumb: 'Home' },
  },

  // Autenticação · se já logado, authGuard redireciona internamente
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(m => m.LoginComponent),
    title: 'Entrar',
  },

  // Dashboard protegido por authGuard
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard],
    title: 'Dashboard',
    data: { breadcrumb: 'Dashboard' },
  },

  // Catálogo de cursos · lazy, com preloading
  {
    path: 'courses',
    loadChildren: () =>
      import('./features/courses/courses.routes').then(m => m.COURSES_ROUTES),
    data: { preload: true, breadcrumb: 'Cursos' },
  },

  // Perfil com resolver + unsavedChangesGuard
  {
    path: 'profile',
    loadComponent: () =>
      import('./features/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [authGuard],
    canDeactivate: [unsavedChangesGuard],
    resolve: { profile: profileResolver },
    title: 'Meu Perfil',
    data: { breadcrumb: 'Perfil' },
  },

  // Settings com rotas filhas lazy (loadComponent por aba)
  {
    path: 'settings',
    loadComponent: () =>
      import('./features/settings/settings.component').then(m => m.SettingsComponent),
    canActivate: [authGuard],
    title: 'Configurações',
    data: { breadcrumb: 'Configurações' },
    children: [
      {
        path: '',
        redirectTo: 'account',
        pathMatch: 'full',
      },
      {
        path: 'account',
        loadComponent: () =>
          import('./features/settings/account/account-settings.component')
            .then(m => m.AccountSettingsComponent),
        title: 'Conta',
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./features/settings/notifications/notifications-settings.component')
            .then(m => m.NotificationsSettingsComponent),
        title: 'Notificações',
      },
      {
        path: 'appearance',
        loadComponent: () =>
          import('./features/settings/appearance/appearance-settings.component')
            .then(m => m.AppearanceSettingsComponent),
        title: 'Aparência',
      },
      {
        path: 'security',
        loadComponent: () =>
          import('./features/settings/security/security-settings.component')
            .then(m => m.SecuritySettingsComponent),
        title: 'Segurança',
      },
    ],
  },

  // Admin · lazy + duplo guard (login + role admin)
  {
    path: 'admin',
    loadChildren: () =>
      import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES),
    canActivate: [authGuard, adminGuard],
  },

  // 404 · wildcard (deve ser sempre a última rota!)
  {
    path: '404',
    loadComponent: () =>
      import('./shared/components/not-found/not-found.component')
        .then(m => m.NotFoundComponent),
    title: 'Página não encontrada',
  },
  {
    path: '**',
    redirectTo: '404',
  },
];
