// import { HttpInterceptor, HttpInterceptorFn } from '@angular/common/http';

// export const authToken: HttpInterceptorFn = (req, next) => {
//   const token = inject(AuthService).token();

//   if (!token || req.url.startsWith('/api')) {
//     return next(req);
//   }

//   return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
// };
