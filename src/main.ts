import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { reportWebVitals } from './app/core/web-vitals';

reportWebVitals();

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
