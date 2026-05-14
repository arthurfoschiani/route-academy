import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="login-container page-fade">
      <div class="login-card">
        <div class="login-header">
          <div class="login-logo">⬡</div>
          <h1>RouteAcademy</h1>
          <p>Entre para continuar aprendendo</p>
        </div>

        @if (error) {
          <div class="error-banner">{{ error }}</div>
        }

        <form (ngSubmit)="onSubmit()" #form="ngForm">
          <div class="form-group">
            <label>E-mail</label>
            <input
              type="email"
              name="email"
              [(ngModel)]="email"
              required
              placeholder="seu@email.dev"
            />
          </div>
          <div class="form-group">
            <label>Senha</label>
            <input
              type="password"
              name="password"
              [(ngModel)]="password"
              required
              placeholder="••••••"
            />
          </div>

          <button type="submit" class="btn btn-primary submit-btn" [disabled]="loading">
            {{ loading ? 'Entrando...' : 'Entrar' }}
          </button>
        </form>

        <div class="demo-accounts">
          <p class="demo-label">Contas de demonstração</p>
          <div class="demo-grid">
            <button class="demo-btn" (click)="fillDemo('admin')">
              <strong>Admin</strong>
              <span>arthur&#64;academy.dev</span>
            </button>
            <button class="demo-btn" (click)="fillDemo('student')">
              <strong>Estudante</strong>
              <span>ana&#64;academy.dev</span>
            </button>
          </div>
          <p class="demo-hint">Senha: <code>123456</code></p>
        </div>
      </div>

      <div class="routing-info">
        <h3>Como esta rota funciona</h3>
        <div class="info-item">
          <span class="label">Guard:</span>
          <span>Se já logado, redireciona para <code>/dashboard</code></span>
        </div>
        <div class="info-item">
          <span class="label">returnUrl:</span>
          <span>QueryParam preserva a URL de origem após login</span>
        </div>
        <div class="info-item">
          <span class="label">Exemplo:</span>
          <span><code>/login?returnUrl=/admin</code></span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      min-height: calc(100vh - var(--navbar-height));
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 24px;
      padding: 40px 20px;
    }

    .login-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 40px;
      width: 100%;
      max-width: 420px;
    }

    .login-header {
      text-align: center;
      margin-bottom: 32px;

      .login-logo {
        font-size: 40px;
        color: var(--primary);
        margin-bottom: 8px;
      }

      h1 { font-size: 24px; font-weight: 700; margin-bottom: 6px; }
      p { color: var(--text-muted); font-size: 14px; }
    }

    .error-banner {
      background: rgba(239,68,68,0.1);
      border: 1px solid rgba(239,68,68,0.3);
      color: #fca5a5;
      padding: 10px 16px;
      border-radius: var(--radius-sm);
      font-size: 14px;
      margin-bottom: 20px;
    }

    .submit-btn {
      width: 100%;
      justify-content: center;
      padding: 12px;
      font-size: 15px;
      margin-top: 4px;
    }

    .demo-accounts {
      margin-top: 28px;
      padding-top: 28px;
      border-top: 1px solid var(--border);

      .demo-label {
        font-size: 12px;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 12px;
        text-align: center;
      }

      .demo-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    }

    .demo-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 10px;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      color: var(--text);
      font-size: 12px;
      transition: all var(--transition);

      strong { font-size: 13px; margin-bottom: 2px; }
      span { color: var(--text-muted); }
      &:hover { border-color: var(--primary); }
    }

    .demo-hint {
      text-align: center;
      font-size: 13px;
      color: var(--text-muted);
      margin-top: 10px;
    }

    .routing-info {
      background: rgba(99,102,241,0.06);
      border: 1px solid rgba(99,102,241,0.2);
      border-radius: var(--radius);
      padding: 20px 24px;
      width: 100%;
      max-width: 420px;

      h3 { font-size: 13px; font-weight: 600; color: var(--primary-light); margin-bottom: 14px; text-transform: uppercase; letter-spacing: 0.5px; }

      .info-item {
        display: flex;
        gap: 10px;
        font-size: 13px;
        margin-bottom: 8px;
        line-height: 1.5;

        .label { color: var(--text-muted); min-width: 70px; font-weight: 500; }
        span { color: var(--text); }
      }
    }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  fillDemo(type: 'admin' | 'student') {
    this.email = type === 'admin' ? 'arthur@academy.dev' : 'ana@academy.dev';
    this.password = '123456';
  }

  onSubmit() {
    this.error = '';
    this.loading = true;

    setTimeout(() => {
      const ok = this.auth.login(this.email, this.password);
      if (ok) {
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/dashboard';
        this.router.navigateByUrl(returnUrl);
      } else {
        this.error = 'E-mail ou senha incorretos.';
        this.loading = false;
      }
    }, 600);
  }
}
