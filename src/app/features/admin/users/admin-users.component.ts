import { Component } from '@angular/core';

interface MockUser {
  id: string;
  name: string;
  email: string;
  role: string;
  enrolled: number;
  joined: string;
}

@Component({
  selector: 'app-admin-users',
  standalone: true,
  template: `
    <div class="admin-users page-fade">
      <div class="page-header">
        <h1>Usuários</h1>
        <p>{{ users.length }} usuários cadastrados na plataforma.</p>
      </div>

      <div class="lazy-badge">
        ⚡ Este componente foi carregado via <code>loadComponent</code> (lazy loading) dentro da rota admin.
      </div>

      <table class="users-table">
        <thead>
          <tr>
            <th>Usuário</th>
            <th>E-mail</th>
            <th>Role</th>
            <th>Cursos</th>
            <th>Membro desde</th>
          </tr>
        </thead>
        <tbody>
          @for (user of users; track user.id) {
            <tr>
              <td>{{ user.name }}</td>
              <td class="muted">{{ user.email }}</td>
              <td>
                <span class="badge badge-{{ user.role === 'admin' ? 'warning' : 'primary' }}">
                  {{ user.role }}
                </span>
              </td>
              <td>{{ user.enrolled }}</td>
              <td class="muted">{{ user.joined }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .admin-users { max-width: 1200px; margin: 0 auto; }

    .lazy-badge {
      background: rgba(16,185,129,0.08);
      border: 1px solid rgba(16,185,129,0.25);
      border-radius: var(--radius-sm);
      padding: 10px 16px;
      font-size: 13px;
      color: #6ee7b7;
      margin-bottom: 24px;
    }

    .users-table {
      width: 100%;
      border-collapse: collapse;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      overflow: hidden;

      th, td { padding: 14px 16px; text-align: left; border-bottom: 1px solid var(--border); font-size: 14px; }
      th { font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--text-muted); font-weight: 600; background: rgba(255,255,255,0.02); }
      tr:last-child td { border-bottom: none; }
      .muted { color: var(--text-muted); }
    }
  `]
})
export class AdminUsersComponent {
  users: MockUser[] = [
    { id: '1', name: 'Arthur Foschiani', email: 'arthur@academy.dev', role: 'admin', enrolled: 2, joined: '2024-01-15' },
    { id: '2', name: 'Ana Silva', email: 'ana@academy.dev', role: 'student', enrolled: 1, joined: '2024-03-10' },
    { id: '3', name: 'Bruno Castro', email: 'bruno@academy.dev', role: 'student', enrolled: 3, joined: '2024-02-20' },
    { id: '4', name: 'Carla Martins', email: 'carla@academy.dev', role: 'student', enrolled: 1, joined: '2024-04-05' },
    { id: '5', name: 'Daniel Rocha', email: 'daniel@academy.dev', role: 'student', enrolled: 4, joined: '2024-05-12' },
  ];
}
