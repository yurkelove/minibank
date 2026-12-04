import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SpendingItem } from '../../../core/api/models';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-spending-chart',
  imports: [CurrencyPipe],
  templateUrl: './spending-chart.html',
  styleUrl: './spending-chart.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpendingChart {
  readonly data = input.required<SpendingItem[]>();

  protected readonly bars = computed(() => {
    const max = Math.max(...this.data().map((i) => i.amount), 1);
    return this.data().map((i) => ({ ...i, percent: (i.amount / max) * 100 }));
  });
}
