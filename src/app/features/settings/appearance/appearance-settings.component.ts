import { Component } from '@angular/core';

@Component({
  selector: 'app-appearance-settings',
  standalone: true,
  template: `
    <div class="page-fade">
      <h2>Aparência</h2>
      <p style="color: var(--text-muted); margin: 12px 0 24px">Personalize a interface ao seu gosto.</p>
      <div class="theme-grid">
        <div class="theme-option active">
          <div class="theme-preview dark"></div>
          <span>Escuro (ativo)</span>
        </div>
        <div class="theme-option">
          <div class="theme-preview light"></div>
          <span>Claro</span>
        </div>
        <div class="theme-option">
          <div class="theme-preview system"></div>
          <span>Sistema</span>
        </div>
      </div>
      <div class="route-note">
        <strong>Rota:</strong> <code>/settings/appearance</code> — cada aba é um <code>loadComponent</code> lazy
      </div>
    </div>
  `,
  styles: [`
    h2 { font-size: 20px; font-weight: 600; }
    .theme-grid { display: flex; gap: 16px; margin-top: 8px; }
    .theme-option { display: flex; flex-direction: column; align-items: center; gap: 8px; cursor: pointer; font-size: 13px; color: var(--text-muted); }
    .theme-option.active { color: var(--primary-light); }
    .theme-preview { width: 80px; height: 56px; border-radius: var(--radius-sm); border: 2px solid var(--border); }
    .theme-option.active .theme-preview { border-color: var(--primary); }
    .dark { background: #0f172a; }
    .light { background: #f1f5f9; }
    .system { background: linear-gradient(135deg, #0f172a 50%, #f1f5f9 50%); }
    .route-note { margin-top: 24px; font-size: 13px; color: var(--text-muted); padding: 12px; background: var(--bg); border-radius: var(--radius-sm); border: 1px solid var(--border); }
  `]
})
export class AppearanceSettingsComponent {}
