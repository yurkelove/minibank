// import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
// import { catchError, throwError } from 'rxjs';

// export const errorInterceptors: HttpInterceptorFn = (req, next) => {
//   const rounter = inject(Router);
//   const auth = inject(AuthService);

//   return next(req).pipe(
//     catchError((err: HttpResponse) => {
//       if (err.status === 401) {
//         auth.logout();
//         router.navigateByUrl('/login');
//       }

//       return throwError(() => err);
//     }),
//   );
// };
