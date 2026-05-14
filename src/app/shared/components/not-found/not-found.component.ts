import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found page-fade">
      <div class="code">404</div>
      <h1>Página não encontrada</h1>
      <p>A rota que você tentou acessar não existe ou foi movida.</p>
      <div class="hint">
        <code>Route not matched — wildcard (**) caught this URL</code>
      </div>
      <a routerLink="/home" class="btn btn-primary">Voltar ao início</a>
    </div>
  `,
  styles: [`
    .not-found {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: calc(100vh - var(--navbar-height));
      text-align: center;
      gap: 16px;
      padding: 40px;

      .code {
        font-size: 120px;
        font-weight: 800;
        line-height: 1;
        background: linear-gradient(135deg, var(--primary), var(--primary-light));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      h1 { font-size: 28px; }
      p { color: var(--text-muted); max-width: 400px; }

      .hint {
        background: var(--bg-card);
        border: 1px solid var(--border);
        border-radius: var(--radius-sm);
        padding: 12px 20px;
        margin: 8px 0;
      }
    }
  `]
})
export class NotFoundComponent {}
