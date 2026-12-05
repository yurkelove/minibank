import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export interface LabUser {
  name: string;
}

@Component({
  selector: 'app-lab-badge',
  template: `<strong>{{ user().name }}</strong> <small>{{ tick() }}</small>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LabBadge {
  readonly user = input.required<LabUser>();

  private checks = 0;
  protected tick(): number {
    return ++this.checks; // счётчик: сколько раз Angular перечитал шаблон
  }
}
