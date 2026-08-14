import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  LucideArrowRight,
  LucideCircleAlert,
  LucideDynamicIcon,
  LucideEye,
  LucideEyeOff,
  LucideLoaderCircle,
  LucideLock,
  LucideMail,
} from '@lucide/angular';
import { AuthService } from '../../../core/auth/auth.service';
import { LogoComponent } from '../../../shared/components/logo/logo.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    LogoComponent,
    LucideMail,
    LucideLock,
    LucideArrowRight,
    LucideCircleAlert,
    LucideLoaderCircle,
    LucideDynamicIcon,
  ],
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly showPassword = signal(false);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly passwordIcon = computed(() => (this.showPassword() ? LucideEyeOff : LucideEye));

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [false],
  });

  ngOnInit(): void {
    if (this.auth.isLoggedIn()) {
      void this.router.navigateByUrl('/admin/dashboard');
      return;
    }

    const remembered = this.auth.getRememberedEmail();
    if (remembered) {
      this.form.patchValue({ email: remembered, rememberMe: true });
    }
  }

  get email() {
    return this.form.controls.email;
  }

  get password() {
    return this.form.controls.password;
  }

  submit(): void {
    this.errorMessage.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    const { email, password, rememberMe } = this.form.getRawValue();
    const success = this.auth.login(email, password, rememberMe);

    if (!success) {
      this.loading.set(false);
      this.errorMessage.set('Invalid email or password. Please check your credentials and try again.');
      return;
    }

    void this.router.navigateByUrl('/admin/dashboard');
  }
}
