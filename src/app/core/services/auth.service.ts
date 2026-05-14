import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../shared/models/user.model';

const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Arthur Foschiani',
    email: 'arthur@academy.dev',
    role: 'admin',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Arthur',
    bio: 'Angular enthusiast and routing expert. Building the future of web education.',
    enrolledCourses: ['routing-fundamentals', 'rxjs-mastery'],
    joinedAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Ana Silva',
    email: 'ana@academy.dev',
    role: 'student',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Ana',
    bio: 'Frontend developer learning Angular deeply.',
    enrolledCourses: ['routing-fundamentals'],
    joinedAt: '2024-03-10',
  },
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _user = signal<User | null>(null);

  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => this._user() !== null);
  readonly isAdmin = computed(() => this._user()?.role === 'admin');

  constructor(private router: Router) {
    const stored = sessionStorage.getItem('ra_user');
    if (stored) {
      this._user.set(JSON.parse(stored));
    }
  }

  login(email: string, password: string): boolean {
    const found = MOCK_USERS.find(u => u.email === email);
    if (found && password === '123456') {
      this._user.set(found);
      sessionStorage.setItem('ra_user', JSON.stringify(found));
      return true;
    }
    return false;
  }

  logout(): void {
    this._user.set(null);
    sessionStorage.removeItem('ra_user');
    this.router.navigate(['/login']);
  }

  updateProfile(partial: Partial<User>): void {
    const current = this._user();
    if (!current) return;
    const updated = { ...current, ...partial };
    this._user.set(updated);
    sessionStorage.setItem('ra_user', JSON.stringify(updated));
  }
}
