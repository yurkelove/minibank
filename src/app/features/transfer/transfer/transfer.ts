import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-transfer',
  imports: [],
  template: '<h1>Перевод</h1>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Transfer {}
