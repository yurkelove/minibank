import { InjectionToken } from '@angular/core';

export interface ApiConfig {
  baseUrl: string;
  delayMs: number;
}

export const API_CONFIG = new InjectionToken<ApiConfig>('API_CONFIG', {
  providedIn: 'root',
  factory: () => ({ baseUrl: '/api', delayMs: 400 }),
});
