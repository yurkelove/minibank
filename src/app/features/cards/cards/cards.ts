import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-cards',
  imports: [],
  template: '<h1>Карты</h1>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cards {}
