import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { User } from '../../shared/models/user.model';
import { of } from 'rxjs';

export const profileResolver: ResolveFn<User | null> = () => {
  const auth = inject(AuthService);
  return of(auth.user());
};
