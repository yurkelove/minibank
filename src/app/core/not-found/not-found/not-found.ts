import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiButton } from '../../../ui/button/button';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, UiButton],
  template: `<h1>Страница не найдена</h1>
    <a uiButton routerLink="/dashboard">На главную</a>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {}
