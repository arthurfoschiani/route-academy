import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-notifications-settings',
  standalone: true,
  template: `
    <div class="page-fade">
      <h2>Notificações</h2>
      <p style="color: var(--text-muted); margin: 12px 0 24px">Controle o que você quer receber.</p>
      @for (item of items(); track item.key) {
        <div class="toggle-row">
          <div>
            <div class="toggle-label">{{ item.label }}</div>
            <div class="toggle-desc">{{ item.desc }}</div>
          </div>
          <button class="toggle" [class.on]="item.on" (click)="toggle(item)">
            <span class="knob"></span>
          </button>
        </div>
      }
      <div class="route-note">
        <strong>Rota:</strong> <code>/settings/notifications</code> — rota filha lazy com <code>loadComponent</code>
      </div>
    </div>
  `,
  styles: [`
    h2 { font-size: 20px; font-weight: 600; }
    .toggle-row { display: flex; align-items: center; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid var(--border); }
    .toggle-label { font-size: 14px; font-weight: 500; }
    .toggle-desc { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
    .toggle { width: 44px; height: 24px; border-radius: 12px; background: var(--border); border: none; position: relative; transition: background var(--transition); flex-shrink: 0; }
    .toggle.on { background: var(--primary); }
    .knob { position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: white; transition: transform var(--transition); display: block; }
    .toggle.on .knob { transform: translateX(20px); }
    .route-note { margin-top: 20px; font-size: 13px; color: var(--text-muted); padding: 12px; background: var(--bg); border-radius: var(--radius-sm); border: 1px solid var(--border); }
  `]
})
export class NotificationsSettingsComponent {
  items = signal([
    { key: 'email', label: 'E-mail de novos cursos', desc: 'Receba notificações quando novos cursos forem lançados.', on: true },
    { key: 'progress', label: 'Lembretes de progresso', desc: 'Lembretes semanais sobre seus cursos em andamento.', on: true },
    { key: 'promo', label: 'Promoções e descontos', desc: 'Fique por dentro das ofertas especiais.', on: false },
  ]);

  toggle(item: { key: string; label: string; desc: string; on: boolean }) {
    this.items.update(items =>
      items.map(i => i.key === item.key ? { ...i, on: !i.on } : i)
    );
  }
}
