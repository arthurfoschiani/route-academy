import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-analytics',
  standalone: true,
  template: `
    <div class="admin-analytics page-fade">
      <div class="page-header">
        <h1>Analytics</h1>
        <p>Métricas de engajamento dos cursos.</p>
      </div>

      <div class="lazy-badge">
        ⚡ Carregado via <code>loadComponent</code> — só baixa este chunk quando você navega para cá.
      </div>

      <div class="grid grid-2">
        @for (metric of metrics; track metric.label) {
          <div class="metric-card">
            <div class="metric-header">
              <span class="metric-icon">{{ metric.icon }}</span>
              <span class="metric-label">{{ metric.label }}</span>
            </div>
            <div class="bar-chart">
              @for (bar of metric.data; track bar.label) {
                <div class="bar-row">
                  <span class="bar-label">{{ bar.label }}</span>
                  <div class="bar-track">
                    <div class="bar-fill" [style.width]="bar.pct + '%'">
                      <span>{{ bar.value }}</span>
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .admin-analytics { max-width: 1200px; margin: 0 auto; }

    .lazy-badge {
      background: rgba(16,185,129,0.08);
      border: 1px solid rgba(16,185,129,0.25);
      border-radius: var(--radius-sm);
      padding: 10px 16px;
      font-size: 13px;
      color: #6ee7b7;
      margin-bottom: 24px;
    }

    .metric-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 24px;

      .metric-header {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 20px;
        .metric-icon { font-size: 20px; }
        .metric-label { font-size: 15px; font-weight: 600; }
      }
    }

    .bar-chart { display: flex; flex-direction: column; gap: 12px; }

    .bar-row {
      display: flex;
      align-items: center;
      gap: 12px;

      .bar-label { font-size: 12px; color: var(--text-muted); min-width: 80px; }
      .bar-track { flex: 1; height: 24px; background: var(--bg); border-radius: 4px; overflow: hidden; }
      .bar-fill {
        height: 100%;
        background: linear-gradient(90deg, var(--primary), var(--primary-light));
        border-radius: 4px;
        display: flex;
        align-items: center;
        padding-right: 8px;
        justify-content: flex-end;
        transition: width 1s ease;

        span { font-size: 11px; color: white; font-weight: 600; }
      }
    }
  `]
})
export class AdminAnalyticsComponent {
  metrics = [
    {
      icon: '📈',
      label: 'Visualizações por Curso',
      data: [
        { label: 'Routing', pct: 90, value: '4.2k' },
        { label: 'RxJS', pct: 75, value: '3.5k' },
        { label: 'Signals', pct: 60, value: '2.8k' },
        { label: 'Forms', pct: 45, value: '2.1k' },
        { label: 'Testing', pct: 30, value: '1.4k' },
      ]
    },
    {
      icon: '✅',
      label: 'Taxa de Conclusão',
      data: [
        { label: 'Routing', pct: 72, value: '72%' },
        { label: 'Signals', pct: 65, value: '65%' },
        { label: 'Forms', pct: 58, value: '58%' },
        { label: 'RxJS', pct: 44, value: '44%' },
        { label: 'Testing', pct: 38, value: '38%' },
      ]
    }
  ];
}
