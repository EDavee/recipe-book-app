import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthResponseData, AuthService } from './auth.service';
import { LoadingspinnerComponent } from '../shared/loading-spinner.component';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

/**
 * @description
 * This component is handling the login and sign up state of the application and redirecting the user and giving access to the
 * recipe page if authenticated.
 *  **/

@Component({
  selector: 'app-auth',
  imports: [FormsModule, LoadingspinnerComponent],
  templateUrl: './auth.component.html',
  standalone: true,
  styleUrl: './auth.component.css',
})
export class AuthComponent {
  public isLoginMode: boolean = true;
  public isLoading: boolean = false;
  public error?: string;
  public authService = inject(AuthService);
  public router = inject(Router);

  public onSwitchMode(): void {
    this.isLoginMode = !this.isLoginMode;
  }

  public onSubmit(form: NgForm): void {
    if (!form.valid) {
      return;
    }
    const email = form.value.email;
    const password = form.value.password;
    let authObs: Observable<AuthResponseData>;

    this.isLoading = true;

    if (this.isLoginMode) {
      authObs = this.authService.login(email, password);
    } else {
      authObs = this.authService.signUp(email, password);
    }
    authObs.subscribe({
      next: (resData) => {
        this.isLoading = false;
        this.router.navigate(['/recipes']);
      },
      error: (errorMessage) => {
        console.log(errorMessage);
        this.isLoading = false;
        this.error = errorMessage;
      },
    });

    form.reset();
  }
}
