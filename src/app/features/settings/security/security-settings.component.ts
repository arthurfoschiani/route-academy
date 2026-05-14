import { Component } from '@angular/core';

@Component({
  selector: 'app-security-settings',
  standalone: true,
  template: `
    <div class="page-fade">
      <h2>Segurança</h2>
      <p style="color: var(--text-muted); margin: 12px 0 24px">Gerencie sua senha e autenticação.</p>
      <div class="form-group">
        <label>Senha atual</label>
        <input type="password" value="••••••••" readonly />
      </div>
      <div class="form-group">
        <label>Nova senha</label>
        <input type="password" placeholder="Nova senha..." />
      </div>
      <button class="btn btn-primary btn-sm">Alterar senha</button>
      <div class="route-note">
        <strong>Rota:</strong> <code>/settings/security</code> — rota filha com redirect padrão para <code>account</code>
      </div>
    </div>
  `,
  styles: [`
    h2 { font-size: 20px; font-weight: 600; }
    .route-note { margin-top: 24px; font-size: 13px; color: var(--text-muted); padding: 12px; background: var(--bg); border-radius: var(--radius-sm); border: 1px solid var(--border); }
  `]
})
export class SecuritySettingsComponent {}
