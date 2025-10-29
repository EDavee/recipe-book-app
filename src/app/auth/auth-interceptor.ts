import {
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpParams,
  HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { exhaustMap, Observable, take } from 'rxjs';
import { AuthService } from './auth.service';

/**
 * @description
 * An HTTP Interceptor function which attaches the user_token to the outging request.
 * This interceptor uses the AuthService to read the user data and token.
 * The token is attached to the auth HTTP parameter before sending the request.
 * @param {HttpRequest<unknown>} req is the outgoing HTTP request.
 * @param {HttpHandlerFn} next is the next handler in the chain to forward the modified request.
 * @returns {Observable<HttpEvent<unknown>>} the forwarded request's event stream.
 * **/

export const authInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const authService = inject(AuthService);

  return authService.user.pipe(
    take(1),
    exhaustMap((user) => {
      const user_token = user?.token || '';
      const modifiedReq = req.clone({
        params: new HttpParams().set('auth', user_token),
      });
      return next(modifiedReq);
    })
  );
};
