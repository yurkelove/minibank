import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  template: `<h1>Главная</h1>
    <p>Здесь будет сводка по счетам</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {}
