import { HttpInterceptorFn } from '@angular/common/http';
import { Injectable, signal, computed, inject } from '@angular/core';
import { finalize } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private active = signal(0);
  readonly isLoading = computed(() => this.active() > 0);

  start() {
    this.active.update((c) => c + 1);
  }

  stop() {
    this.active.update((c) => c - 1);
  }
}

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loading = inject(LoadingService);
  loading.start();
  return next(req).pipe(finalize(() => loading.stop));
};
