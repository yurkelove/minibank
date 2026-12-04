import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'ui-skeleton',
  template: '',
  styles: `
    :host {
      display: block;
      width: var(--sk-w);
      height: var(--sk-h);
      border-radius: var(--radius-md);
      background: var(--color-border);
      animation: pulse 1.2s ease-in-out infinite;
    }
    @keyframes pulse {
      50% {
        opacity: 0.5;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      :host {
        animation: none;
      }
    }
  `,
  host: {
    '[style.--sk-w]': 'width()',
    '[style.--sk-h]': 'height()',
    'aria-hidden': 'true',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiSkeleton {
  readonly width = input('100%');
  readonly height = input('1rem');
}
