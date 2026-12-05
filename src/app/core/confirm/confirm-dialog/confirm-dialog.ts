import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UiButton } from '../../../ui/button/button';

export interface ConfirmOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

@Component({
  selector: 'app-confirm-dialog',
  imports: [UiButton],
  template: `
    <h2>{{ data.title }}</h2>
    <p>{{ data.message }}</p>
    <div class="actions">
      <button uiButton variant="ghost" (click)="ref.close(false)">
        {{ data.cancelText ?? 'Отмена' }}
      </button>
      <button uiButton (click)="ref.close(true)">{{ data.confirmText ?? 'Подтвердить' }}</button>
    </div>
  `,
  styles: `
    :host {
      display: block;
      min-width: 320px;
      max-width: 90vw;
      padding: var(--space-5);
      border-radius: var(--radius-md);
      background: var(--color-surface);
      color: var(--color-text);
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: var(--space-3);
      margin-top: var(--space-4);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmDialog {
  protected readonly ref = inject<DialogRef<boolean>>(DialogRef);
  protected readonly data = inject<ConfirmOptions>(DIALOG_DATA);
}
