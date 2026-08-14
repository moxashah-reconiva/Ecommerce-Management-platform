import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/auth/auth.guard';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { CategoriesComponent } from './features/admin/categories/categories.component';
import { CouponsComponent } from './features/admin/coupons/coupons.component';
import { CustomerDetailComponent } from './features/admin/customers/customer-detail.component';
import { CustomersComponent } from './features/admin/customers/customers.component';
import { DashboardComponent } from './features/admin/dashboard/dashboard.component';
import { NotificationsComponent } from './features/admin/notifications/notifications.component';
import { OrderDetailComponent } from './features/admin/orders/order-detail.component';
import { OrdersComponent } from './features/admin/orders/orders.component';
import { ProductDetailComponent } from './features/admin/products/product-detail.component';
import { ProductFormComponent } from './features/admin/products/product-form.component';
import { ProductsComponent } from './features/admin/products/products.component';
import { ReportsComponent } from './features/admin/reports/reports.component';
import { ReviewsComponent } from './features/admin/reviews/reviews.component';
import { NotFoundComponent } from './features/admin/not-found/not-found.component';
import { ProfileComponent } from './features/admin/profile/profile.component';
import { SettingsComponent } from './features/admin/settings/settings.component';
import { WeatherComponent } from './features/admin/weather/weather.component';
import { ForgotPasswordComponent } from './features/auth/forgot-password/forgot-password.component';
import { LoginComponent } from './features/auth/login/login.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'admin/dashboard',
  },
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'login',
        component: LoginComponent,
        canActivate: [guestGuard],
      },
      {
        path: 'forgot-password',
        component: ForgotPasswordComponent,
        canActivate: [guestGuard],
      },
    ],
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'weather', component: WeatherComponent },
      { path: 'products/new', component: ProductFormComponent },
      { path: 'products/:id/edit', component: ProductFormComponent },
      { path: 'products/:id', component: ProductDetailComponent },
      { path: 'products', component: ProductsComponent },
      { path: 'categories', component: CategoriesComponent },
      { path: 'orders/:id', component: OrderDetailComponent },
      { path: 'orders', component: OrdersComponent },
      { path: 'customers/:id', component: CustomerDetailComponent },
      { path: 'customers', component: CustomersComponent },
      { path: 'reviews', component: ReviewsComponent },
      { path: 'coupons', component: CouponsComponent },
      { path: 'reports', component: ReportsComponent },
      { path: 'notifications', component: NotificationsComponent },
      { path: 'settings', component: SettingsComponent },
      { path: 'profile', component: ProfileComponent },
      { path: '**', component: NotFoundComponent },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
