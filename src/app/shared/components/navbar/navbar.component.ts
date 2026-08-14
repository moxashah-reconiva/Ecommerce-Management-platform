import { Component, inject, output, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  LucideBell,
  LucideCheck,
  LucideDynamicIcon,
  LucideLogOut,
  LucideMenu,
  LucideSearch,
  LucideSettings,
  LucideUser,
} from '@lucide/angular';
import { NotificationService } from '../../../core/catalog/notification.service';
import { ADMIN_DISPLAY_NAME } from '../../../core/auth/auth.models';
import { AuthService } from '../../../core/auth/auth.service';
import { noticeIcon } from '../../../core/utils/notice-icon';
import { ModalComponent } from '../modal/modal.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    ModalComponent,
    LucideDynamicIcon,
    LucideMenu,
    LucideSearch,
    LucideBell,
    LucideCheck,
    LucideUser,
    LucideSettings,
    LucideLogOut,
  ],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly notices = inject(NotificationService);

  readonly menuToggle = output<void>();

  readonly profileOpen = signal(false);
  readonly notificationsOpen = signal(false);
  readonly logoutOpen = signal(false);

  readonly user = this.auth.user;
  readonly displayName = ADMIN_DISPLAY_NAME;

  initials(): string {
    return 'JD';
  }

  iconFor = noticeIcon;

  toggleProfile(): void {
    this.profileOpen.update((open) => !open);
    this.notificationsOpen.set(false);
  }

  toggleNotifications(): void {
    this.notificationsOpen.update((open) => !open);
    this.profileOpen.set(false);
  }

  closeMenus(): void {
    this.profileOpen.set(false);
    this.notificationsOpen.set(false);
  }

  markAllRead(): void {
    this.notices.markAllRead();
  }

  openNotice(link: string, id: number): void {
    this.notices.markRead(id);
    this.closeMenus();
    void this.router.navigateByUrl(link);
  }

  goNotifications(): void {
    this.closeMenus();
    void this.router.navigateByUrl('/admin/notifications');
  }

  requestLogout(): void {
    this.closeMenus();
    this.logoutOpen.set(true);
  }

  confirmLogout(): void {
    this.logoutOpen.set(false);
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }

  goProfile(): void {
    this.closeMenus();
    void this.router.navigateByUrl('/admin/profile');
  }

  goSettings(): void {
    this.closeMenus();
    void this.router.navigateByUrl('/admin/settings');
  }
}
