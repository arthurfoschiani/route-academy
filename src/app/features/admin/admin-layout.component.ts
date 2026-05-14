import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BreadcrumbsComponent } from '../../shared/components/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, BreadcrumbsComponent],
  template: `
    <div class="admin-layout">
      <aside class="admin-sidebar">
        <div class="sidebar-header">
          <span class="sidebar-icon">⚙️</span>
          <span>Administração</span>
        </div>
        <nav>
          <a routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">
            <span>🏠</span> Visão Geral
          </a>
          <a routerLink="/admin/users" routerLinkActive="active">
            <span>👥</span> Usuários
          </a>
          <a routerLink="/admin/analytics" routerLinkActive="active">
            <span>📊</span> Analytics
          </a>
        </nav>
      </aside>
      <main class="admin-main">
        <app-breadcrumbs />
        <router-outlet />
      </main>
    </div>
  `,
  styles: [`
    .admin-layout {
      display: flex;
      min-height: calc(100vh - var(--navbar-height));
    }

    .admin-sidebar {
      width: 220px;
      background: var(--bg-card);
      border-right: 1px solid var(--border);
      flex-shrink: 0;
      padding: 24px 16px;

      .sidebar-header {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        font-weight: 600;
        color: var(--accent);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        padding: 0 8px;
        margin-bottom: 20px;
      }

      nav {
        display: flex;
        flex-direction: column;
        gap: 2px;

        a {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 12px;
          border-radius: var(--radius-sm);
          color: var(--text-muted);
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          transition: all var(--transition);

          &:hover { color: var(--text); background: rgba(255,255,255,0.04); }
          &.active { color: var(--accent); background: rgba(245,158,11,0.1); }
        }
      }
    }

    .admin-main {
      flex: 1;
      overflow: auto;
      padding: 24px 40px;
    }
  `]
})
export class AdminLayoutComponent {}
