import { Component } from '@angular/core';

@Component({
  selector: 'app-account-settings',
  standalone: true,
  template: `
    <div class="page-fade">
      <h2>Conta</h2>
      <p style="color: var(--text-muted); margin: 12px 0 24px">Gerencie suas credenciais e dados de conta.</p>
      <div class="form-group">
        <label>Nome de usuário</label>
        <input value="arthurfoschiani" readonly />
      </div>
      <div class="form-group">
        <label>E-mail</label>
        <input value="arthur@academy.dev" readonly />
      </div>
      <div class="route-note">
        <strong>Rota:</strong> <code>/settings/account</code> — rota filha carregada com <code>loadComponent</code>
      </div>
    </div>
  `,
  styles: [`
    h2 { font-size: 20px; font-weight: 600; }
    .route-note { margin-top: 20px; font-size: 13px; color: var(--text-muted); padding: 12px; background: var(--bg); border-radius: var(--radius-sm); border: 1px solid var(--border); }
  `]
})
export class AccountSettingsComponent {}
