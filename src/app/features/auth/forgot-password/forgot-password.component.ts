import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  LucideArrowLeft,
  LucideCircleAlert,
  LucideCircleCheck,
  LucideLoaderCircle,
  LucideMail,
  LucideSend,
} from '@lucide/angular';
import { AuthService } from '../../../core/auth/auth.service';
import { LogoComponent } from '../../../shared/components/logo/logo.component';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    LogoComponent,
    LucideMail,
    LucideSend,
    LucideArrowLeft,
    LucideCircleAlert,
    LucideCircleCheck,
    LucideLoaderCircle,
  ],
  templateUrl: './forgot-password.component.html',
})
export class ForgotPasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);

  readonly loading = signal(false);
  readonly submitted = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly submittedEmail = signal('');

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  get email() {
    return this.form.controls.email;
  }

  submit(): void {
    this.errorMessage.set(null);
    this.submitted.set(false);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    const email = this.form.controls.email.getRawValue();

    window.setTimeout(() => {
      this.loading.set(false);

      if (!this.auth.emailExists(email)) {
        this.errorMessage.set('We could not find an account with that email.');
        return;
      }

      this.submittedEmail.set(email);
      this.submitted.set(true);
    }, 650);
  }
}
