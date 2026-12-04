import { httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { API_CONFIG } from '../../../core/api/api-config';
import { Card } from '../../../core/api/models';
import { UiButton } from '../../../ui/button/button';
import { UiSkeleton } from '../../../ui/skeleton/skeleton';

@Component({
  selector: 'app-cards',
  imports: [RouterLink, UiButton, UiSkeleton],
  templateUrl: './cards.html',
  styleUrl: './cards.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cards {
  private readonly baseUrl = inject(API_CONFIG).baseUrl;

  protected readonly cards = httpResource<Card[]>(() => `${this.baseUrl}/cards`); // ①
}
