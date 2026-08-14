import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { SidebarComponent } from '../../shared/components/sidebar/sidebar.component';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { ToastComponent } from '../../shared/components/toast/toast.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, SidebarComponent, ToastComponent, BreadcrumbComponent],
  templateUrl: './admin-layout.component.html',
})
export class AdminLayoutComponent {
  readonly mobileOpen = signal(false);
  readonly collapsed = signal(false);

  toggleMenu(): void {
    this.mobileOpen.update((value) => !value);
  }

  toggleDesktop(): void {
    this.collapsed.update((value) => !value);
  }

  closeMobile(): void {
    this.mobileOpen.set(false);
  }
}
