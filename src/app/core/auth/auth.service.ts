import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { API_CONFIG } from '../api/api-config';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

export const TOKEN_KEY = 'minibank-token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly baseUrl = inject(API_CONFIG).baseUrl;

  // На сервере sessionStorage нет — там storage = null, и токен считается отсутствующим
  private readonly storage = isPlatformBrowser(inject(PLATFORM_ID)) ? sessionStorage : null;

  private readonly _token = signal<string | null>(this.storage?.getItem(TOKEN_KEY) ?? null);
  readonly token = this._token.asReadonly();
  readonly isLoggedIn = computed(() => this._token() !== null);

  login(cred: { email: string; password: string }) {
    return this.http.post<{ token: string }>(`${this.baseUrl}/login`, cred).pipe(
      tap(({ token }) => {
        this.storage?.setItem(TOKEN_KEY, token);
        this._token.set(token);
      }),
    );
  }

  logout(): void {
    this.storage?.removeItem(TOKEN_KEY);
    this._token.set(null);
    void this.router.navigate(['/login']);
  }
}
