import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  catchError,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  of,
  startWith,
  switchMap,
  tap,
} from 'rxjs';
import { API_CONFIG } from '../../../core/api/api-config';
import { CATEGORIES, Transaction } from '../../../core/api/models';
import { UiSkeleton } from '../../../ui/skeleton/skeleton';
import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-history',
  imports: [ReactiveFormsModule, CurrencyPipe, DatePipe, UiSkeleton, ScrollingModule],
  templateUrl: './history.html',
  styleUrl: './history.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class History {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_CONFIG).baseUrl;

  protected readonly categories = CATEGORIES;
  protected readonly search = new FormControl('', { nonNullable: true });
  protected readonly category = new FormControl('all', { nonNullable: true });
  protected readonly loading = signal(true);

  protected readonly trackById = (_: number, t: Transaction) => t.id;

  protected readonly transactions = toSignal(
    combineLatest([
      this.search.valueChanges.pipe(debounceTime(300), distinctUntilChanged(), startWith('')),
      this.category.valueChanges.pipe(startWith('all')),
    ]).pipe(
      tap(() => this.loading.set(true)),
      switchMap(([q, category]) =>
        this.http
          .get<Transaction[]>(`${this.baseUrl}/transactions`, { params: { q, category } })
          .pipe(catchError(() => of([] as Transaction[]))),
      ),
      tap(() => this.loading.set(false)),
    ),
    { initialValue: [] as Transaction[] },
  );
}
