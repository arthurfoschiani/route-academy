import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BreadcrumbsComponent } from '../../shared/components/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, BreadcrumbsComponent],
  template: `
    <div class="settings page-fade">
      <app-breadcrumbs />

      <div class="page-header">
        <h1>Configurações</h1>
        <p>Esta página demonstra rotas filhas com <code>RouterOutlet</code> aninhado.</p>
      </div>

      <div class="settings-layout">
        <nav class="settings-nav">
          <a routerLink="account" routerLinkActive="active">Conta</a>
          <a routerLink="notifications" routerLinkActive="active">Notificações</a>
          <a routerLink="appearance" routerLinkActive="active">Aparência</a>
          <a routerLink="security" routerLinkActive="active">Segurança</a>
        </nav>

        <div class="settings-content">
          <router-outlet />
        </div>
      </div>
    </div>
  `,
  styles: [`
    .settings { padding: 32px 40px; max-width: 1100px; margin: 0 auto; }

    .settings-layout {
      display: grid;
      grid-template-columns: 200px 1fr;
      gap: 24px;
    }

    .settings-nav {
      display: flex;
      flex-direction: column;
      gap: 2px;

      a {
        display: block;
        padding: 9px 14px;
        border-radius: var(--radius-sm);
        color: var(--text-muted);
        font-size: 14px;
        font-weight: 500;
        text-decoration: none;
        transition: all var(--transition);

        &:hover { color: var(--text); background: rgba(255,255,255,0.04); }
        &.active { color: var(--primary-light); background: rgba(99,102,241,0.12); }
      }
    }

    .settings-content {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 28px;
      min-height: 300px;
    }
  `]
})
export class SettingsComponent {}
