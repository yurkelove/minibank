import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { email, form, FormField, minLength, required, submit } from '@angular/forms/signals';
import { UiButton } from '../../../ui/button/button';
import { AuthService } from '../../../core/auth/auth.service';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-login',
  imports: [FormField, UiButton],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  // withComponentInputBinding кладёт сюда undefined, если ?returnUrl нет в адресе —
  // дефолт из input('/') при этом затирается
  readonly returnUrl = input<string>();
  protected readonly model = signal({ email: '', password: '' });

  protected readonly loginForm = form(this.model, (path) => {
    required(path.email, { message: 'Введите емейл' });
    email(path.email, { message: 'Некоректный емейл' });
    required(path.password, { message: 'Введите пароль' });
    minLength(path.password, 8, { message: 'Минимум 8 символов' });
  });

  protected readonly serverError = signal('');

  protected async onSubmit(event: Event): Promise<void> {
    event.preventDefault();
    this.serverError.set('');

    await submit(this.loginForm, async (field) => {
      try {
        await firstValueFrom(this.auth.login(field().value()));
      } catch {
        this.serverError.set('Неверный емейл или пароль');
        return;
      }
      const url = this.returnUrl();
      await this.router.navigateByUrl(url?.startsWith('/') ? url : '/');
    });
  }
}
