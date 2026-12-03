import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-history',
  imports: [],
  template: '<h1>История</h1>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class History {}
