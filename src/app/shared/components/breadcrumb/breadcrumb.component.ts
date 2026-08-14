import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';

interface BreadcrumbItem {
  label: string;
  url: string;
}

const PAGE: Record<string, string> = {
  dashboard: 'Dashboard',
  weather: 'Weather',
  products: 'Products',
  categories: 'Categories',
  orders: 'Orders',
  customers: 'Customers',
  reviews: 'Reviews',
  coupons: 'Coupons',
  reports: 'Reports',
  notifications: 'Notifications',
  settings: 'Settings',
  profile: 'Profile',
  new: 'Add product',
  edit: 'Edit',
};

const GROUP: Record<string, { label: string; url: string }> = {
  dashboard: { label: 'Overview', url: '/admin/dashboard' },
  weather: { label: 'Overview', url: '/admin/dashboard' },
  products: { label: 'Commerce', url: '/admin/products' },
  categories: { label: 'Commerce', url: '/admin/products' },
  orders: { label: 'Commerce', url: '/admin/products' },
  customers: { label: 'Commerce', url: '/admin/products' },
  reviews: { label: 'Commerce', url: '/admin/products' },
  coupons: { label: 'Commerce', url: '/admin/products' },
  reports: { label: 'Commerce', url: '/admin/products' },
  notifications: { label: 'Account', url: '/admin/profile' },
  settings: { label: 'Account', url: '/admin/profile' },
  profile: { label: 'Account', url: '/admin/profile' },
};

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './breadcrumb.component.html',
})
export class BreadcrumbComponent {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly items = signal<BreadcrumbItem[]>(this.buildCrumbs());

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.items.set(this.buildCrumbs()));
  }

  private buildCrumbs(): BreadcrumbItem[] {
    const parts = this.router.url.split('?')[0].split('/').filter(Boolean);
    if (parts[0] !== 'admin' || !parts[1]) {
      return [];
    }

    const group = GROUP[parts[1]];
    if (!group) {
      return [];
    }

    const crumbs: BreadcrumbItem[] = [{ label: group.label, url: group.url }];
    let url = '/admin';

    for (const part of parts.slice(1)) {
      url += `/${part}`;
      crumbs.push({ label: this.labelFor(part), url });
    }

    return crumbs;
  }

  private labelFor(part: string): string {
    if (PAGE[part]) {
      return PAGE[part];
    }
    if (/^\d+$/.test(part)) {
      return 'Details';
    }
    return decodeURIComponent(part);
  }
}
