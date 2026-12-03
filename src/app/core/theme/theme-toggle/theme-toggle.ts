import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UiButton } from '../../../ui/button/button';
import { ThemeService } from '../theme-service';

@Component({
  selector: 'app-theme-toggle',
  imports: [UiButton],
  template: `
    <button
      uiButton
      variant="ghost"
      size="sm"
      (click)="themeService.toggle()"
      [attr.aria-label]="themeService.isDark() ? 'Включить светлую тему' : 'Включить тёмную тему'"
    >
      {{ themeService.isDark() ? 'Светлая' : 'Тёмная' }}
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeToggle {
  protected readonly themeService = inject(ThemeService);
}
