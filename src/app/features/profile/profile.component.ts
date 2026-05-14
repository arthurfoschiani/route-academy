import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { BreadcrumbsComponent } from '../../shared/components/breadcrumbs/breadcrumbs.component';
import { HasUnsavedChanges } from '../../core/guards/unsaved-changes.guard';
import { User } from '../../shared/models/user.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, BreadcrumbsComponent],
  template: `
    <div class="profile page-fade">
      <app-breadcrumbs />

      <div class="page-header">
        <h1>Meu Perfil</h1>
        <p>Gerencie suas informações pessoais.</p>
      </div>

      @if (user()) {
        <div class="profile-layout">
          <div class="profile-sidebar">
            <div class="avatar-wrap">
              <img [src]="user()!.avatar" [alt]="user()!.name" />
            </div>
            <h3>{{ user()!.name }}</h3>
            <span class="badge badge-{{ user()!.role === 'admin' ? 'warning' : 'primary' }}">
              {{ user()!.role }}
            </span>
            <p class="join-date">Membro desde {{ user()!.joinedAt }}</p>

            <div class="resolver-info">
              <div class="info-label">Como este dado chegou aqui</div>
              <p>Via <code>profileResolver</code> — os dados do usuário foram resolvidos <strong>antes</strong> da navegação completar.</p>
              <pre>{{ resolverData }}</pre>
            </div>
          </div>

          <form class="profile-form" (ngSubmit)="save()" #form="ngForm">
            <div class="form-group">
              <label>Nome completo</label>
              <input name="name" [(ngModel)]="editName" (ngModelChange)="dirty.set(true)" />
            </div>
            <div class="form-group">
              <label>Bio</label>
              <textarea name="bio" [(ngModel)]="editBio" rows="4" (ngModelChange)="dirty.set(true)"></textarea>
            </div>
            <div class="form-group">
              <label>E-mail</label>
              <input name="email" [value]="user()!.email" disabled />
            </div>

            @if (saved()) {
              <div class="saved-banner">✓ Perfil salvo com sucesso!</div>
            }

            @if (dirty()) {
              <div class="unsaved-banner">
                ⚠️ Você tem alterações não salvas — tente sair desta página para ver o <code>unsavedChangesGuard</code> em ação.
              </div>
            }

            <div class="form-actions">
              <button type="submit" class="btn btn-primary">Salvar alterações</button>
              <button type="button" class="btn btn-ghost" (click)="reset()">Descartar</button>
            </div>
          </form>
        </div>
      }
    </div>
  `,
  styles: [`
    .profile { padding: 32px 40px; max-width: 1100px; margin: 0 auto; }

    .profile-layout {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 32px;
      align-items: start;
    }

    .profile-sidebar {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 28px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 10px;

      .avatar-wrap img {
        width: 96px;
        height: 96px;
        border-radius: 50%;
        border: 3px solid var(--primary);
        background: var(--bg);
      }

      h3 { font-size: 18px; font-weight: 600; }
      .join-date { font-size: 12px; color: var(--text-muted); }
    }

    .resolver-info {
      margin-top: 16px;
      text-align: left;
      width: 100%;
      background: rgba(99,102,241,0.06);
      border: 1px solid rgba(99,102,241,0.2);
      border-radius: var(--radius-sm);
      padding: 14px;

      .info-label { font-size: 11px; color: var(--primary-light); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px; font-weight: 600; }
      p { font-size: 12px; color: var(--text-muted); line-height: 1.6; margin-bottom: 8px; }
      pre { font-size: 10px; color: #a5b4fc; font-family: 'Fira Code', monospace; line-height: 1.7; overflow-x: auto; }
    }

    .profile-form {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 32px;

      textarea { resize: vertical; }
    }

    .saved-banner {
      background: rgba(16,185,129,0.1);
      border: 1px solid rgba(16,185,129,0.3);
      color: #6ee7b7;
      padding: 10px 16px;
      border-radius: var(--radius-sm);
      font-size: 14px;
      margin-bottom: 16px;
    }

    .unsaved-banner {
      background: rgba(245,158,11,0.1);
      border: 1px solid rgba(245,158,11,0.3);
      color: #fcd34d;
      padding: 10px 16px;
      border-radius: var(--radius-sm);
      font-size: 13px;
      margin-bottom: 16px;
      line-height: 1.5;
    }

    .form-actions { display: flex; gap: 12px; margin-top: 4px; }
  `]
})
export class ProfileComponent implements OnInit, HasUnsavedChanges {
  auth = inject(AuthService);
  private route = inject(ActivatedRoute);

  user = signal<User | null>(null);
  editName = '';
  editBio = '';
  dirty = signal(false);
  saved = signal(false);

  resolverData = `// profile.resolver.ts
export const profileResolver: ResolveFn<User | null> = () => {
  const auth = inject(AuthService);
  return of(auth.user());
};

// Na rota:
resolve: { profile: profileResolver }

// No componente (via snapshot):
const user = route.snapshot.data['profile'];`;

  ngOnInit() {
    const resolved = this.route.snapshot.data['profile'] as User | null;
    this.user.set(resolved ?? this.auth.user());
    this.editName = this.user()?.name ?? '';
    this.editBio = this.user()?.bio ?? '';
  }

  hasUnsavedChanges(): boolean {
    return this.dirty();
  }

  save() {
    this.auth.updateProfile({ name: this.editName, bio: this.editBio });
    this.user.set(this.auth.user());
    this.dirty.set(false);
    this.saved.set(true);
    setTimeout(() => this.saved.set(false), 3000);
  }

  reset() {
    this.editName = this.user()?.name ?? '';
    this.editBio = this.user()?.bio ?? '';
    this.dirty.set(false);
  }
}
