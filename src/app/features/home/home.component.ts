import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ConceptCard {
  icon: string;
  title: string;
  description: string;
  route: string;
  tag: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home page-fade">
      <section class="hero">
        <div class="hero-badge">Angular 18 · Routing Mastery</div>
        <h1>Domine o <span class="gradient">Router</span> do Angular</h1>
        <p>
          Um projeto prático cobrindo todos os conceitos de roteamento usados em
          aplicações Angular de produção. Explore, quebre e aprenda.
        </p>
        <div class="hero-actions">
          <a routerLink="/courses" class="btn btn-primary">Ver Cursos</a>
          <a routerLink="/dashboard" class="btn btn-secondary">Dashboard</a>
        </div>
      </section>

      <section class="concepts">
        <h2>O que você vai aprender</h2>
        <div class="grid grid-3">
          @for (card of concepts; track card.title) {
            <a [routerLink]="card.route" class="concept-card">
              <div class="concept-icon">{{ card.icon }}</div>
              <div class="concept-tag">{{ card.tag }}</div>
              <h3>{{ card.title }}</h3>
              <p>{{ card.description }}</p>
            </a>
          }
        </div>
      </section>

      <section class="concept-highlight">
        <div class="highlight-content">
          <h2>Rotas em projetos reais</h2>
          <p>Este projeto simula uma plataforma de cursos completa com autenticação, área de admin, cursos lazy-loaded, breadcrumbs dinâmicos, animações e muito mais.</p>
          <div class="feature-list">
            @for (f of features; track f) {
              <div class="feature-item">
                <span class="check">✓</span>
                <span>{{ f }}</span>
              </div>
            }
          </div>
        </div>
        <div class="highlight-code">
          <div class="code-header">
            <span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span>
            <span class="code-title">app.routes.ts</span>
          </div>
          <pre>{{ codeSnippet }}</pre>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home { padding: 0; }

    .hero {
      text-align: center;
      padding: 80px 40px;
      max-width: 700px;
      margin: 0 auto;

      .hero-badge {
        display: inline-block;
        background: rgba(99,102,241,0.15);
        color: var(--primary-light);
        border: 1px solid rgba(99,102,241,0.3);
        padding: 4px 16px;
        border-radius: 20px;
        font-size: 13px;
        font-weight: 600;
        margin-bottom: 24px;
        letter-spacing: 0.5px;
      }

      h1 {
        font-size: 52px;
        font-weight: 800;
        line-height: 1.15;
        margin-bottom: 20px;
        .gradient {
          background: linear-gradient(135deg, var(--primary), var(--primary-light));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      }

      p {
        color: var(--text-muted);
        font-size: 18px;
        line-height: 1.7;
        margin-bottom: 32px;
      }

      .hero-actions { display: flex; gap: 12px; justify-content: center; }
    }

    .concepts {
      padding: 0 40px 60px;
      max-width: 1200px;
      margin: 0 auto;

      h2 {
        font-size: 22px;
        font-weight: 700;
        margin-bottom: 24px;
        color: var(--text-muted);
        text-transform: uppercase;
        letter-spacing: 1px;
        font-size: 13px;
      }
    }

    .concept-card {
      display: block;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 24px;
      text-decoration: none;
      transition: all var(--transition);

      &:hover {
        border-color: var(--primary);
        transform: translateY(-2px);
        box-shadow: var(--shadow);
      }

      .concept-icon { font-size: 28px; margin-bottom: 12px; }
      .concept-tag {
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.8px;
        color: var(--primary-light);
        margin-bottom: 8px;
      }
      h3 { font-size: 16px; font-weight: 600; margin-bottom: 8px; color: var(--text); }
      p { font-size: 13px; color: var(--text-muted); line-height: 1.6; }
    }

    .concept-highlight {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
      align-items: center;
      padding: 60px 40px;
      max-width: 1200px;
      margin: 0 auto;
      background: var(--bg-card);
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);

      h2 { font-size: 28px; font-weight: 700; margin-bottom: 16px; }
      p { color: var(--text-muted); margin-bottom: 24px; line-height: 1.7; }
    }

    .feature-list {
      display: flex;
      flex-direction: column;
      gap: 10px;

      .feature-item {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 14px;
        .check { color: var(--success); font-weight: 700; }
      }
    }

    .highlight-code {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      overflow: hidden;

      .code-header {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 10px 16px;
        border-bottom: 1px solid var(--border);
        background: rgba(255,255,255,0.02);

        .dot { width: 10px; height: 10px; border-radius: 50%; }
        .red { background: #ef4444; }
        .yellow { background: #f59e0b; }
        .green { background: #10b981; }
        .code-title { margin-left: 8px; font-size: 12px; color: var(--text-muted); }
      }

      pre {
        padding: 20px;
        font-family: 'Fira Code', monospace;
        font-size: 12px;
        color: #a5b4fc;
        line-height: 1.8;
        overflow-x: auto;
        white-space: pre;
      }
    }

    @media (max-width: 768px) {
      .hero h1 { font-size: 36px; }
      .concept-highlight { grid-template-columns: 1fr; }
    }
  `]
})
export class HomeComponent {
  concepts: ConceptCard[] = [
    { icon: '🛡️', title: 'Guards Funcionais', description: 'authGuard, adminGuard e canDeactivate protegendo suas rotas com a API funcional do Angular 15+.', route: '/dashboard', tag: 'Guards' },
    { icon: '⚡', title: 'Lazy Loading', description: 'Cursos e Admin carregados sob demanda com loadComponent e loadChildren.', route: '/courses', tag: 'Performance' },
    { icon: '🗺️', title: 'Resolvers', description: 'Dados carregados antes da navegação usando ResolveFn — sem loading states no componente.', route: '/courses/routing-fundamentals', tag: 'Resolvers' },
    { icon: '🍞', title: 'Breadcrumbs Dinâmicos', description: 'Trilha de navegação construída automaticamente a partir dos dados da rota.', route: '/courses', tag: 'UX' },
    { icon: '🔤', title: 'Title Strategy', description: 'Títulos de página automáticos via TitleStrategy customizada.', route: '/courses', tag: 'SEO' },
    { icon: '📦', title: 'Preloading Strategy', description: 'SelectivePreloadStrategy carrega módulos importantes em background após o boot.', route: '/admin', tag: 'Strategy' },
    { icon: '🧭', title: 'Rotas Filhas', description: 'Nested routes dentro de cursos com múltiplos RouterOutlets.', route: '/courses/routing-fundamentals', tag: 'Child Routes' },
    { icon: '🔑', title: 'withComponentInputBinding', description: 'Params da rota injetados diretamente como @Input() no componente.', route: '/courses/routing-fundamentals', tag: 'Angular 16+' },
    { icon: '🎬', title: 'Animações de Rota', description: 'Transições suaves entre páginas com Angular Animations.', route: '/home', tag: 'Animations' },
  ];

  features = [
    'provideRouter com withDebugTracing, withViewTransitions',
    'Guards funcionais (CanActivateFn, CanDeactivateFn)',
    'Resolvers com ResolveFn (dados antes da navegação)',
    'Lazy loading com loadComponent e loadChildren',
    'Rotas filhas com RouterOutlet aninhado',
    'Breadcrumbs dinâmicos via route data',
    'TitleStrategy customizada por rota',
    'SelectivePreloadStrategy',
    'ScrollPositionRestoration',
  ];

  codeSnippet = `export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },

  // Lazy loaded com guard
  {
    path: 'courses',
    loadChildren: () => import('./features/courses/courses.routes')
      .then(m => m.COURSES_ROUTES),
    data: { preload: true },
  },

  // Rota protegida + resolver
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
    data: { breadcrumb: 'Dashboard' },
  },

  // Admin: lazy + guards em cascata
  {
    path: 'admin',
    loadChildren: () => import('./features/admin/admin.routes')
      .then(m => m.ADMIN_ROUTES),
    canActivate: [authGuard, adminGuard],
  },

  { path: '**', component: NotFoundComponent },
];`;
}
