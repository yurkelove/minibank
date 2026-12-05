import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ThemeToggle } from '../../theme/theme-toggle/theme-toggle';
import { AuthService } from '../../auth/auth.service';
import { UiButton } from '../../../ui/button/button';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ThemeToggle, UiButton],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Shell {
  protected readonly auth = inject(AuthService);

  protected readonly links = [
    { path: '/dashboard', label: 'Главная' },
    { path: '/cards', label: 'Карты' },
    { path: '/history', label: 'История' },
    { path: '/transfer', label: 'Перевод' },
  ];
}
