import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { API_CONFIG } from '../api/api-config';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

export const TOKEN_KEY = 'minibank-token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly baseUrl = inject(API_CONFIG).baseUrl;

  private readonly _token = signal<string | null>(sessionStorage.getItem(TOKEN_KEY));
  readonly token = this._token.asReadonly();
  readonly isLoggedIn = computed(() => this._token() !== null);

  login(cred: { email: string; password: string }) {
    return this.http.post<{ token: string }>(`${this.baseUrl}/login`, cred).pipe(
      tap(({ token }) => {
        sessionStorage.setItem(TOKEN_KEY, token);
        this._token.set(token);
      }),
    );
  }

  logout(): void {
    sessionStorage.removeItem(TOKEN_KEY);
    this._token.set(null);
    void this.router.navigate(['/login']);
  }
}
