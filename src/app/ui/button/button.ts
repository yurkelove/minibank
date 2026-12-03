import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  // ① Атрибутный селектор: компонент вешается на НАСТОЯЩИЙ <button> или <a>
  selector: 'button[uiButton], a[uiButton]',
  imports: [],
  // ② Шаблон: спиннер при загрузке + то, что написали внутри кнопки
  template: `
    @if (loading()) {
      <span class="spinner" aria-hidden="true"></span>
    }
    <ng-content />
  `,
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // ③ host — привязки к самому элементу <button>, на котором живёт компонент
  host: {
    '[class]': 'classes()',
    '[attr.disabled]': 'isDisabled() ? "" : null', // null = атрибут убрать совсем
    '[attr.aria-busy]': 'loading() || null',
  },
})
export class UiButton {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');

  //Булевые инпуты с booleanAttribute
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  //Производные состояиния - computed
  protected readonly isDisabled = computed(() => this.disabled() || this.loading());
  protected readonly classes = computed(
    () => `ui-button ui-button--${this.variant()} ui-button--${this.size()}`,
  );
}
