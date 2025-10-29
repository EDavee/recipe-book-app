import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, tap, throwError } from 'rxjs';
import { User } from './user.model';
import { Router } from '@angular/router';

/**
 * @description
 * This service is responsible for handling the authentication of the user.
 *  Also for signing up/in the user, with a simple response error handling.
 * The project is using the firebase rest API to store user data and additional infos.  **/

export interface AuthResponseData {
  idToken: string;
  email: string;
  refreshToken: string;
  expiresIn: string;
  localId: string;
  registered?: boolean;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  /**
   * @description
   * The BehaviorSubject of the User object.
   * Null if the user is not signed in otherwise it contains the signed in user.
   * The is what other components use to monitor the state of sign in.
   */

  public user = new BehaviorSubject<User | null>(null);
  public router = inject(Router);

  private tokenExpirationTimer: any;

  constructor(private http: HttpClient) {}

  /**
   *
   * @param email the user's email address
   * @param password the user's password
   * @returns {Observable<AuthResponseData>} the authentication response data from the Firebase API.
   * @throws {string} An error message if the sign up fails (see the cases below).
   */

  public signUp(email: string, password: string): Observable<AuthResponseData> {
    return this.http
      .post<AuthResponseData>(
        'https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyCMWacw9mXGP-kNzF-vUcg2GLjq4CgRIL4',
        {
          email: email,
          password: password,
          returnSecureToken: true,
        }
      )
      .pipe(
        catchError((errorRes) => this.handleError(errorRes)),
        tap((resData) => {
          this.handleAuthentication(
            resData.email,
            resData.localId,
            resData.idToken,
            +resData.expiresIn
          );
        })
      );
  }

  /**
   * @description Logs in the user with the provided email and password.
   * @param email The user's email.
   * @param password The user's password.
   * @returns {Observable<AuthResponseData>} the authentication response data from the Firebase API.
   * @throws {string} An error message if the sign up fails (see the cases below).
   */

  public login(email: string, password: string): Observable<AuthResponseData> {
    return this.http
      .post<AuthResponseData>(
        'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyCMWacw9mXGP-kNzF-vUcg2GLjq4CgRIL4',
        {
          email: email,
          password: password,
          returnSecureToken: true,
        }
      )
      .pipe(
        catchError((errorRes) => this.handleError(errorRes)),
        tap((resData) => {
          this.handleAuthentication(
            resData.email,
            resData.localId,
            resData.idToken,
            +resData.expiresIn
          );
        })
      );
  }

  /**
   * @description
   * Attempts to autmatically login the user based on the data stored in the local storage.
   * If a valid token is found, it sets the user BehaviorSubject and starts the auto login.
   */

  public autoLogin(): void {
    const userDataString: string | null = localStorage.getItem('userData');
    if (!userDataString) {
      return;
    }
    const userData: {
      email: string;
      id: string;
      _token: string;
      _tokenExpirationDate: string;
    } = JSON.parse(userDataString);

    const loadedUser = new User(
      userData.email,
      userData.id,
      userData._token,
      new Date(userData._tokenExpirationDate)
    );

    if (loadedUser.token) {
      this.user.next(loadedUser);
      const expirationDuration =
        new Date(userData._tokenExpirationDate).getTime() -
        new Date().getTime();
      this.autoLogout(expirationDuration);
    }
  }

  /**
   * @description
   * Logs out the currently authenticated user.
   *
   * It sets the user state to null, removes user data from localStorage,
   * clears the auto-logout timer, and navigates the user to the /auth route.
   */

  public autoLogout(expirationDuration: number): void {
    this.tokenExpirationTimer = setTimeout(() => {
      this.logout();
    }, expirationDuration);
  }

  public logout(): void {
    this.user.next(null);
    this.router.navigate(['/auth']);
    localStorage.removeItem('userData');
    if (this.tokenExpirationTimer) {
      clearTimeout(this.tokenExpirationTimer);
    }
    this.tokenExpirationTimer = null;
  }

  private handleAuthentication(
    email: string,
    userId: string,
    token: string,
    expiresIn: number
  ): void {
    const expirationDate = new Date(new Date().getTime() + expiresIn * 1000);
    const user = new User(email, userId, token, expirationDate);
    this.user.next(user);
    this.autoLogout(expiresIn * 1000);
    localStorage.setItem('userData', JSON.stringify(user));
  }

  private handleError(errorRes: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred !';
    console.log(errorRes.error);
    if (!errorRes.error || !errorRes.error.error) {
      return throwError(() => errorMessage);
    }
    switch (errorRes.error.error.message) {
      case 'EMAIL_EXISTS':
        errorMessage = 'This email already exists !';
        break;
      case 'INVALID_LOGIN_CREDENTIALS':
        errorMessage = 'Invalid login credentials !';
        break;
      case 'INVALID_PASSWORD':
        errorMessage = 'Invalid password !';
        break;
      case 'EMAIL_NOT_FOUND':
        errorMessage = 'This email is not registered !';
        break;
      case 'USER_DISABLED':
        errorMessage =
          'The use account has been disabled by an administrator !';
        break;
    }

    return throwError(() => errorMessage);
  }
}
