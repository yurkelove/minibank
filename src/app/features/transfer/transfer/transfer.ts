import { HttpClient, HttpErrorResponse, httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EMPTY, Subject, catchError, exhaustMap, tap } from 'rxjs';
import { API_CONFIG } from '../../../core/api/api-config';
import { Card, TransferRequest, TransferResult } from '../../../core/api/models';
import { UiAmountInput } from '../../../ui/amount-input/amount-input';
import { UiButton } from '../../../ui/button/button';
import { MaskCardPipe } from '../../../ui/mask-card/mask-card.pipe';

@Component({
  selector: 'app-transfer',
  imports: [ReactiveFormsModule, UiAmountInput, UiButton, MaskCardPipe],
  templateUrl: './transfer.html',
  styleUrl: './transfer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Transfer {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_CONFIG).baseUrl;

  protected readonly cards = httpResource<Card[]>(() => `${this.baseUrl}/cards`);

  protected readonly form = this.fb.group({
    fromCardId: ['', Validators.required],
    toCard: ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
    amount: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(1),
      Validators.max(100000),
    ]),
    comment: ['', Validators.maxLength(100)],
  });

  protected readonly status = signal<'idle' | 'sending' | 'success' | 'error'>('idle');
  protected readonly errorMessage = signal('');

  private readonly submit$ = new Subject<TransferRequest>();

  constructor() {
    this.submit$
      .pipe(
        tap(() => this.status.set('sending')),
        //Пока идёт запрос, все новые нажатия игнорируются
        exhaustMap((request) =>
          this.http.post<TransferResult>(`${this.baseUrl}/transfers`, request).pipe(
            tap(() => {
              this.status.set('success');
              this.form.reset();
            }),
            catchError((error: HttpErrorResponse) => {
              this.errorMessage.set(error.error?.message ?? 'Не удалось выполнить перевод');
              this.status.set('error');
              return EMPTY;
            }),
          ),
        ),
        takeUntilDestroyed(), // сам отпишет поток при уничтожение компонента
      )
      .subscribe();
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // показывает все ошибки сразу, если пользователь нажал «Отправить» с пустой формой.
      return;
    }
    this.submit$.next(this.form.getRawValue() as TransferRequest);
  }

  canLeave(): boolean {
    return !this.form.dirty || this.status() === 'success';
  }
}
