import { ChangeDetectionStrategy, Component, forwardRef, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'ui-amount-input',
  template: `
    <input
      #field
      type="text"
      inputmode="decimal"
      autocomplete="off"
      [value]="display()"
      [disabled]="disabled()"
      (input)="onInput(field)"
      (blur)="onBlur()"
    />
    <span class="suffix" aria-hidden="true">₴</span>
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }
    input {
      flex: 1;
      padding: var(--space-2) var(--space-3);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      background: var(--color-surface);
      color: var(--color-text);
      font: inherit;
    }
  `,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => UiAmountInput), multi: true }, // ①
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiAmountInput implements ControlValueAccessor {
  protected readonly display = signal('');
  protected readonly disabled = signal(false);

  private onChange: (value: number | null) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: number | null): void {
    this.display.set(value == null ? '' : String(value));
  }

  registerOnChange(fn: (value: number | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  protected onInput(field: HTMLInputElement): void {
    const cleaned = field.value.replace(',', '.').replace(/[^\d.]/g, '');
    field.value = cleaned;
    this.display.set(cleaned);
    const parsed = parseFloat(cleaned);
    this.onChange(Number.isNaN(parsed) ? null : parsed);
  }

  protected onBlur(): void {
    this.onTouched();
  }
}
