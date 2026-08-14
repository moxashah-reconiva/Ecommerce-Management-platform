import { NgClass } from '@angular/common';
import { Component, inject, input, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import {
  LucideChartColumn,
  LucideChevronDown,
  LucideChevronLeft,
  LucideChevronRight,
  LucideClipboardList,
  LucideCloudSun,
  LucideDynamicIcon,
  LucideIconInput,
  LucideLayoutDashboard,
  LucideLogOut,
  LucidePackage,
  LucideStar,
  LucideTags,
  LucideTicketPercent,
  LucideUsers,
} from '@lucide/angular';
import { ADMIN_DISPLAY_NAME, ADMIN_DISPLAY_ROLE } from '../../../core/auth/auth.models';
import { AuthService } from '../../../core/auth/auth.service';
import { LogoComponent } from '../logo/logo.component';
import { ModalComponent } from '../modal/modal.component';

interface NavItem {
  label: string;
  route?: string;
  icon: LucideIconInput;
  enabled: boolean;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    NgClass,
    RouterLink,
    LucideDynamicIcon,
    LucideChevronLeft,
    LucideChevronRight,
    LucideChevronDown,
    LucideLogOut,
    LogoComponent,
    ModalComponent,
  ],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly collapsed = input(false);
  readonly mobileOpen = input(false);

  readonly closed = output<void>();
  readonly toggle = output<void>();

  readonly user = this.auth.user;
  readonly displayName = ADMIN_DISPLAY_NAME;
  readonly displayRole = ADMIN_DISPLAY_ROLE;
  readonly logoutOpen = signal(false);
  readonly currentUrl = signal(this.router.url.split('?')[0]);
  readonly openGroups = signal<Record<string, boolean>>({
    Overview: true,
    Commerce: true,
  });

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationStart => event instanceof NavigationStart),
        takeUntilDestroyed(),
      )
      .subscribe((event) => this.currentUrl.set(event.url.split('?')[0]));
  }

  readonly groups: NavGroup[] = [
    {
      title: 'Overview',
      items: [
        { label: 'Dashboard', route: '/admin/dashboard', icon: LucideLayoutDashboard, enabled: true },
        { label: 'Weather', route: '/admin/weather', icon: LucideCloudSun, enabled: true },
      ],
    },
    {
      title: 'Commerce',
      items: [
        { label: 'Products', route: '/admin/products', icon: LucidePackage, enabled: true },
        { label: 'Categories', route: '/admin/categories', icon: LucideTags, enabled: true },
        { label: 'Orders', route: '/admin/orders', icon: LucideClipboardList, enabled: true },
        { label: 'Customers', route: '/admin/customers', icon: LucideUsers, enabled: true },
        { label: 'Reviews', route: '/admin/reviews', icon: LucideStar, enabled: true },
        { label: 'Coupons', route: '/admin/coupons', icon: LucideTicketPercent, enabled: true },
        { label: 'Reports', route: '/admin/reports', icon: LucideChartColumn, enabled: true },
      ],
    },
  ];

  isGroupOpen(title: string): boolean {
    return this.openGroups()[title] ?? true;
  }

  toggleGroup(title: string): void {
    this.openGroups.update((groups) => ({ ...groups, [title]: !groups[title] }));
  }

  isActive(route: string, exact = false): boolean {
    const url = this.currentUrl();
    if (exact) {
      return url === route;
    }
    return url === route || url.startsWith(`${route}/`);
  }

  onNav(route: string): void {
    this.currentUrl.set(route);
    this.closed.emit();
  }

  initials(): string {
    return 'JD';
  }

  requestLogout(): void {
    this.logoutOpen.set(true);
  }

  confirmLogout(): void {
    this.logoutOpen.set(false);
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }
}
