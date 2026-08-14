import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../../core/ui/toast.service';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { SelectFieldComponent } from '../../../shared/components/select-field/select-field.component';

const KEY = 'tash_settings';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [ReactiveFormsModule, PageHeaderComponent, SelectFieldComponent],
  templateUrl: './settings.component.html',
})
export class SettingsComponent {
  private readonly fb = inject(FormBuilder);
  private readonly toast = inject(ToastService);
  readonly currencyOptions = ['INR'];

  readonly form = this.fb.nonNullable.group({
    storeName: ['Reconiva', Validators.required],
    email: ['admin123@gmail.com', [Validators.required, Validators.email]],
    phone: ['+91 98765 00000'],
    currency: ['INR'],
    tax: [18],
    shipping: [49],
  });

  constructor() {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      this.form.patchValue(JSON.parse(raw));
    }
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    localStorage.setItem(KEY, JSON.stringify(this.form.getRawValue()));
    this.toast.show('Settings saved');
  }
}
