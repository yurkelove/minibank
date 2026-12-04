import { httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { API_CONFIG } from '../../../core/api/api-config';
import { Card } from '../../../core/api/models';
import { UiButton } from '../../../ui/button/button';
import { UiSkeleton } from '../../../ui/skeleton/skeleton';
import { MaskCardPipe } from '../../../ui/mask-card/mask-card.pipe';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-card-details',
  imports: [RouterLink, UiButton, UiSkeleton, MaskCardPipe],
  templateUrl: './card-details.html',
  styleUrl: './card-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardDetails {
  readonly id = input.required<string>();

  private readonly baseUrl = inject(API_CONFIG).baseUrl;
  protected readonly card = httpResource<Card>(() => `${this.baseUrl}/cards/${this.id()}`);

  protected readonly frozen = linkedSignal(() => this.card.value()?.frozen ?? false);

  protected toggleFreeze(): void {
    this.frozen.update((v) => !v);
  }
}
