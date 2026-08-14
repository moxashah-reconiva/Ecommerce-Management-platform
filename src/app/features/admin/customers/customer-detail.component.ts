import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CustomerService } from '../../../core/catalog/customer.service';
import { OrderService } from '../../../core/catalog/order.service';
import { ReviewService } from '../../../core/catalog/review.service';
import { CustomerRecord, OrderRecord } from '../../../core/models/admin.models';
import { initials, rupee } from '../../../core/utils/format';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { RowActionsComponent } from '../../../shared/components/row-actions/row-actions.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

interface ActivityItem {
  text: string;
  date: string;
}

@Component({
  selector: 'app-customer-detail',
  standalone: true,
  imports: [DatePipe, RouterLink, LoaderComponent, StatusBadgeComponent, RowActionsComponent],
  templateUrl: './customer-detail.component.html',
})
export class CustomerDetailComponent {
  private readonly customersApi = inject(CustomerService);
  private readonly ordersApi = inject(OrderService);
  private readonly reviewsApi = inject(ReviewService);
  private readonly id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  readonly loading = signal(false);
  readonly item = signal<CustomerRecord | null>(null);
  readonly orders = signal<OrderRecord[]>([]);
  readonly activity = signal<ActivityItem[]>([]);
  readonly initials = initials;
  readonly rupee = rupee;

  constructor() {
    void Promise.all([this.customersApi.get(this.id), this.ordersApi.list(), this.reviewsApi.list()]).then(
      ([customer, orders, reviews]) => {
        this.item.set(customer ?? null);
        const history = orders.filter((order) => order.email === customer?.email);
        this.orders.set(history);
        const rows: ActivityItem[] = [
          ...history.map((order) => ({ text: `Order ${order.id} · ${order.status}`, date: order.date })),
          ...reviews
            .filter((review) => review.customer === customer?.name)
            .map((review) => ({ text: `Reviewed ${review.product}`, date: review.date })),
        ];
        this.activity.set(rows.sort((a, b) => b.date.localeCompare(a.date)));
        this.loading.set(false);
      },
    );
  }
}
