import { Component, inject, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <a routerLink="/" class="logo">
        <span class="logo-icon">⬡</span>
        <span class="logo-text">Route<strong>Academy</strong></span>
      </a>

      <div class="nav-links">
        <a routerLink="/home" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Home</a>
        <a routerLink="/courses" routerLinkActive="active">Cursos</a>
        @if (auth.isLoggedIn()) {
          <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
          @if (auth.isAdmin()) {
            <a routerLink="/admin" routerLinkActive="active" class="admin-link">Admin</a>
          }
        }
      </div>

      <div class="nav-actions">
        @if (auth.isLoggedIn()) {
          <a routerLink="/profile" class="user-chip">
            <img [src]="auth.user()?.avatar" [alt]="auth.user()?.name" />
            <span>{{ firstName() }}</span>
          </a>
          <button class="btn btn-ghost btn-sm" (click)="auth.logout()">Sair</button>
        } @else {
          <a routerLink="/login" class="btn btn-primary btn-sm">Entrar</a>
        }
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: var(--navbar-height);
      background: rgba(15,23,42,0.85);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      padding: 0 32px;
      gap: 32px;
      z-index: 100;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 18px;
      color: var(--text);
      text-decoration: none;

      .logo-icon {
        font-size: 24px;
        color: var(--primary);
      }

      strong { color: var(--primary-light); }
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 4px;
      flex: 1;

      a {
        padding: 6px 14px;
        border-radius: var(--radius-sm);
        color: var(--text-muted);
        font-size: 14px;
        font-weight: 500;
        transition: all var(--transition);
        text-decoration: none;

        &:hover { color: var(--text); background: rgba(255,255,255,0.05); }
        &.active { color: var(--primary-light); background: rgba(99,102,241,0.12); }
        &.admin-link { color: var(--accent); }
        &.admin-link.active { background: rgba(245,158,11,0.12); }
      }
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .user-chip {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 4px 12px 4px 4px;
      border-radius: 24px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      text-decoration: none;
      color: var(--text);
      font-size: 14px;
      font-weight: 500;
      transition: all var(--transition);

      img {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: var(--bg);
      }

      &:hover { border-color: var(--primary); }
    }
  `]
})
export class NavbarComponent {
  auth = inject(AuthService);
  firstName = computed(() => this.auth.user()?.name?.split(' ')[0] ?? '');
}
