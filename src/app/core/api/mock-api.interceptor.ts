import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, of, switchMap, throwError, timer } from 'rxjs';
import { API_CONFIG } from './api-config';
import { CARDS, TRANSACTIONS } from './mock-data';
import { TransferRequest } from './models';

interface MockResult {
  status: number;
  body: unknown;
}
const ok = (body: unknown): MockResult => ({ status: 200, body });
const fail = (status: number, message: string): MockResult => ({ status, body: { message } });

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  const { baseUrl, delayMs } = inject(API_CONFIG);
  if (!req.url.startsWith(baseUrl)) return next(req);

  const url = new URL(req.url, 'http://mock');
  const path = url.pathname.slice(baseUrl.length);

  // параметры из { params: {...} } лежат в req.params, а не в req.url
  const params = new URLSearchParams(url.search);
  req.params.keys().forEach((k) => params.set(k, req.params.get(k) ?? ''));
  const result = handle(req.method, path, params, req.body, req.headers.has('Authorization'));

  const wait = path === '/transactions' ? 100 + Math.random() * 700 : delayMs;

  const response$: Observable<HttpResponse<unknown>> =
    result.status >= 400
      ? throwError(
          () => new HttpErrorResponse({ status: result.status, error: result.body, url: req.url }),
        )
      : of(new HttpResponse({ status: result.status, body: result.body }));

  return timer(wait).pipe(switchMap(() => response$)); // ④
};

function handle(
  method: string,
  path: string,
  params: URLSearchParams,
  body: unknown,
  authorized: boolean,
): MockResult {
  if (path !== '/login' && !authorized) return fail(401, 'Требуется вход');

  if (method === 'POST' && path === '/login') {
    const { password } = body as { email: string; password: string };
    return password === 'demo1234'
      ? ok({ token: 'fake-jwt-token' })
      : fail(401, 'Неверный email или пароль');
  }

  if (method === 'GET' && path === '/cards') return ok(CARDS);

  const cardId = path.match(/^\/cards\/(\w+)$/)?.[1];
  if (method === 'GET' && cardId) {
    const card = CARDS.find((c) => c.id === cardId);
    return card ? ok(card) : fail(404, 'Карта не найдена');
  }

  if (method === 'GET' && path === '/summary') {
    const income = TRANSACTIONS.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
    const expenses = -TRANSACTIONS.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0);
    const byCategory = new Map<string, number>();
    for (const t of TRANSACTIONS.filter((t) => t.amount < 0)) {
      byCategory.set(t.category, (byCategory.get(t.category) ?? 0) - t.amount);
    }
    return ok({
      totalBalance: CARDS.filter((c) => c.currency === 'UAH').reduce((s, c) => s + c.balance, 0),
      income,
      expenses,
      spending: [...byCategory].map(([category, amount]) => ({ category, amount })),
    });
  }

  if (method === 'GET' && path === '/transactions') {
    const q = (params.get('q') ?? '').toLowerCase();
    const category = params.get('category') ?? 'all';
    return ok(
      TRANSACTIONS.filter(
        (t) =>
          (category === 'all' || t.category === category) &&
          t.description.toLowerCase().includes(q),
      ),
    );
  }

  if (method === 'POST' && path === '/transfers') {
    const req = body as TransferRequest;
    console.info('[mock] POST /transfers', req);
    return req.amount > 50000
      ? fail(422, 'Превышен лимит перевода: 50 000 ₴')
      : ok({ id: Date.now(), status: 'done' });
  }
  return fail(404, `Нет такого маршрута: ${method} ${path}`);
}
