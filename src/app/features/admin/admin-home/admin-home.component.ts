import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-admin-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="admin-home page-fade">
      <div class="page-header">
        <h1>Painel Admin</h1>
        <p>Bem-vindo, <strong>{{ auth.user()?.name }}</strong>. Área restrita para administradores.</p>
      </div>

      <div class="guard-banner">
        <div class="banner-icon">🛡️</div>
        <div>
          <strong>Protegido por duplo guard</strong>
          <p>Esta rota usa <code>canActivate: [authGuard, adminGuard]</code>. O <code>authGuard</code> verifica se está logado; o <code>adminGuard</code> verifica se tem role <code>admin</code>.</p>
          <p style="margin-top: 6px">Se tentar acessar como estudante, você é redirecionado para <code>/dashboard</code>.</p>
        </div>
      </div>

      <div class="grid grid-4" style="margin: 32px 0">
        <div class="stat-card">
          <div class="stat-label">Total de Usuários</div>
          <div class="stat-value">2.341</div>
          <div class="stat-change up">↑ +12% este mês</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Cursos Ativos</div>
          <div class="stat-value">6</div>
          <div class="stat-change">Publicados</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Receita Mensal</div>
          <div class="stat-value">R$ 28k</div>
          <div class="stat-change up">↑ +8%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Aulas Assistidas</div>
          <div class="stat-value">14.2k</div>
          <div class="stat-change up">Esta semana</div>
        </div>
      </div>

      <div class="admin-nav-grid">
        <a routerLink="users" class="admin-nav-card">
          <div class="nav-icon">👥</div>
          <h3>Usuários</h3>
          <p>Gerencie contas, roles e permissões dos estudantes.</p>
        </a>
        <a routerLink="analytics" class="admin-nav-card">
          <div class="nav-icon">📊</div>
          <h3>Analytics</h3>
          <p>Métricas de engajamento e progresso dos cursos.</p>
        </a>
      </div>
    </div>
  `,
  styles: [`
    .admin-home { max-width: 1200px; margin: 0 auto; }

    .guard-banner {
      display: flex;
      gap: 16px;
      align-items: flex-start;
      background: rgba(245,158,11,0.08);
      border: 1px solid rgba(245,158,11,0.25);
      border-radius: var(--radius);
      padding: 20px 24px;

      .banner-icon { font-size: 28px; flex-shrink: 0; }
      strong { font-size: 15px; color: #fcd34d; display: block; margin-bottom: 6px; }
      p { font-size: 13px; color: var(--text-muted); line-height: 1.6; }
    }

    .admin-nav-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }

    .admin-nav-card {
      display: block;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 28px;
      text-decoration: none;
      transition: all var(--transition);

      &:hover { border-color: var(--accent); transform: translateY(-2px); box-shadow: var(--shadow); }

      .nav-icon { font-size: 36px; margin-bottom: 12px; }
      h3 { font-size: 18px; font-weight: 600; color: var(--text); margin-bottom: 8px; }
      p { font-size: 14px; color: var(--text-muted); line-height: 1.5; }
    }
  `]
})
export class AdminHomeComponent {
  auth = inject(AuthService);
}
