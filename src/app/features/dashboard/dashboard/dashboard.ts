import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, forkJoin, of } from 'rxjs';
import { API_CONFIG } from '../../../core/api/api-config';
import { Card, Summary } from '../../../core/api/models';
import { MaskCardPipe } from '../../../ui/mask-card/mask-card.pipe';
import { UiSkeleton } from '../../../ui/skeleton/skeleton';
import { SpendingChart } from '../spending-chart/spending-chart';
import { LogoComponent } from './logo/logo.component';

@Component({
  selector: 'app-dashboard',
  imports: [CurrencyPipe, DatePipe, MaskCardPipe, UiSkeleton, SpendingChart, LogoComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_CONFIG).baseUrl;

  protected readonly today = new Date();

  // undefined — грузится, null — ошибка, объект — данные
  protected readonly data = toSignal(
    forkJoin({
      // ①
      summary: this.http.get<Summary>(`${this.baseUrl}/summary`),
      cards: this.http.get<Card[]>(`${this.baseUrl}/cards`),
    }).pipe(catchError(() => of(null))), // ②
    { initialValue: undefined }, // ③
  );
}
