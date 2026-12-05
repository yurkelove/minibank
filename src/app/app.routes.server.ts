import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'login', renderMode: RenderMode.Prerender }, // готовый HTML при сборке
  { path: '**', renderMode: RenderMode.Client }, // страницы за логином — только в браузере
];
