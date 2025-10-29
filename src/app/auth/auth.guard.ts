import { inject, Injectable } from '@angular/core';
import { CanActivate, GuardResult, MaybeAsync, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { map, take } from 'rxjs';

/**
 * @description
 * A simple auth guard to handle the redirection of the user in case of authentication.
 * **/

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  public authService = inject(AuthService);
  public router = inject(Router);

  public canActivate(): MaybeAsync<GuardResult> {
    return this.authService.user.pipe(
      take(1),
      map((user) => {
        const isAuth = !!user;
        if (isAuth) {
          return true;
        }
        return this.router.createUrlTree(['/auth']);
      })
    );
  }
}
