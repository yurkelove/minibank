import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  signal,
} from '@angular/core';
import { LabBadge, LabUser } from '../lab-badge/lab-badge';

@Component({
  selector: 'app-lab',
  imports: [LabBadge],
  template: `
    <h1>Лаборатория</h1>

    <h2>Опыт A: поле + setTimeout</h2>
    <p>plain = {{ plain }}</p>
    <button (click)="bumpPlain()">plain +1 через 300 мс</button>
    <button (click)="bumpSignal()">signal +1 через 300 мс</button>
    <p>count = {{ count() }}</p>

    <h2>Опыт B: мутация объекта и OnPush</h2>
    <app-lab-badge [user]="mutableUser" />
    <button (click)="mutate()">мутировать объект</button>
    <app-lab-badge [user]="user()" />
    <button (click)="replace()">заменить через сигнал</button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Lab {
  private readonly cdr = inject(ChangeDetectorRef);

  plain = 0;
  protected readonly count = signal(0);

  mutableUser: LabUser = { name: 'Анна' };
  protected readonly user = signal<LabUser>({ name: 'Борис' });

  protected bumpPlain(): void {
    setTimeout(() => this.plain++, 300);

    // setTimeout(() => {
    //   this.plain++;
    //   this.cdr.markForCheck();
    // }, 300);

    // setTimeout(() => {
    //   this.plain++;
    //   this.cdr.detectChanges();
    // }, 300);
    //  нужен, когда DOM должен быть обновлён сразу после изменения
    // (например, нужно измерить размеры). Разница в одной фразе:
    // markForCheck — «пометь, проверят потом», detectChanges — «проверь прямо сейчас».
    //  Верни код к plain++ без вызовов.
  }

  protected bumpSignal(): void {
    setTimeout(() => this.count.update((c) => c + 1), 300);
  }

  //Урок: при OnPush и сигналах не мутируй, а создавай новое значение ({ ...u, name: ... }, [...list, item]).

  protected mutate(): void {
    this.mutableUser.name += '!';
  }

  protected replace(): void {
    this.user.update((u) => ({ ...u, name: u.name + '!' }));
  }
}
