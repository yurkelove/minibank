import { ChangeDetectionStrategy, Component, DestroyRef, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UiButton } from './ui/button/button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UiButton],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('minibank');
}
