import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ThemeToggle } from '../../theme/theme-toggle/theme-toggle';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ThemeToggle],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Shell {
  protected readonly links = [
    { path: '/dashboard', label: 'Главная' },
    { path: '/cards', label: 'Карты' },
    { path: '/history', label: 'История' },
    { path: '/transfer', label: 'Перевод' },
  ];
}
