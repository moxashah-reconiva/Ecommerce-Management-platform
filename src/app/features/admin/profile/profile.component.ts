import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucidePencil, LucideTrash2 } from '@lucide/angular';
import { ADMIN_DISPLAY_NAME, ADMIN_DISPLAY_ROLE } from '../../../core/auth/auth.models';
import { AuthService } from '../../../core/auth/auth.service';
import { ToastService } from '../../../core/ui/toast.service';
import { initials } from '../../../core/utils/format';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule, ModalComponent, PageHeaderComponent, LucidePencil, LucideTrash2],
  templateUrl: './profile.component.html',
})
export class ProfileComponent {
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  readonly user = this.auth.user;
  readonly profile = this.auth.profile;
  readonly displayRole = ADMIN_DISPLAY_ROLE;
  readonly editing = signal(false);
  readonly deleteOpen = signal(false);
  readonly initials = initials;

  readonly form = this.fb.nonNullable.group({
    name: [ADMIN_DISPLAY_NAME, Validators.required],
    phone: [''],
    location: [''],
  });

  startEdit(): void {
    const data = this.profile();
    this.form.setValue({
      name: data.name || ADMIN_DISPLAY_NAME,
      phone: data.phone,
      location: data.location,
    });
    this.editing.set(true);
  }

  cancelEdit(): void {
    this.editing.set(false);
  }

  save(): void {
    if (this.form.invalid) return;
    this.auth.updateProfile(this.form.getRawValue());
    this.editing.set(false);
    this.toast.show('Profile updated');
  }

  confirmDelete(): void {
    this.auth.resetProfile();
    this.deleteOpen.set(false);
    this.editing.set(false);
    this.toast.show('Profile cleared');
  }
}
