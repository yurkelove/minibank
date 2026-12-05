import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  PreloadAllModules,
  provideRouter,
  withComponentInputBinding,
  withPreloading,
} from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { mockApiInterceptor } from './core/api/mock-api.interceptor';
import { registerLocaleData } from '@angular/common';
import localeUk from '@angular/common/locales/uk';
import { LOCALE_ID } from '@angular/core';
import { authTokenInterceptor } from './core/interceptors/token.interceptors';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

registerLocaleData(localeUk);

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: LOCALE_ID, useValue: 'uk' },
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(), //ид из адреса попадет прямо в input() компонента (урок6)
      withPreloading(PreloadAllModules), // PreloadAllModules грузит всё после старта.
      // Для больших приложений пишут свою PreloadingStrategy (например, грузить только то, у чего в маршруте data: { preload: true }) — не надо тратить трафик пользователя на страницы, куда он не зайдёт.
    ),
    provideHttpClient(
      withFetch(), // Http запросы через fetch вместо XMLRequest
      withInterceptors([authTokenInterceptor, mockApiInterceptor]),
    ),
    provideClientHydration(withEventReplay()),
  ],
};
