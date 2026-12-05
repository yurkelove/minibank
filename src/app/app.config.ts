import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { mockApiInterceptor } from './core/api/mock-api.interceptor';
import { registerLocaleData } from '@angular/common';
import localeUk from '@angular/common/locales/uk';
import { LOCALE_ID } from '@angular/core';
import { authTokenInterceptor } from './core/interceptors/token.interceptors';

registerLocaleData(localeUk);

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: LOCALE_ID, useValue: 'uk' },
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(), //ид из адреса попадет прямо в input() компонента (урок6)
    ),
    provideHttpClient(
      withFetch(), // Http запросы через fetch вместо XMLRequest
      withInterceptors([authTokenInterceptor, mockApiInterceptor]),
    ),
  ],
};
