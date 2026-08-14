import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../../../core/catalog/order.service';
import { OrderRecord } from '../../../core/models/admin.models';
import { rupee } from '../../../core/utils/format';
import { FilterBarComponent } from '../../../shared/components/filter-bar/filter-bar.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { RowActionsComponent } from '../../../shared/components/row-actions/row-actions.component';
import { SearchFieldComponent } from '../../../shared/components/search-field/search-field.component';
import { SelectFieldComponent } from '../../../shared/components/select-field/select-field.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [
    DatePipe,
    FormsModule,
    FilterBarComponent,
    PageHeaderComponent,
    LoaderComponent,
    PaginationComponent,
    RowActionsComponent,
    SearchFieldComponent,
    SelectFieldComponent,
    StatusBadgeComponent,
  ],
  templateUrl: './orders.component.html',
})
export class OrdersComponent {
  private readonly api = inject(OrderService);
  readonly loading = signal(false);
  readonly query = signal('');
  readonly status = signal('All');
  readonly sort = signal('date');
  readonly page = signal(1);
  readonly pageSize = 5;
  readonly all = signal<OrderRecord[]>([]);
  readonly rupee = rupee;
  readonly statusOptions = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  readonly sortOptions = [
    { label: 'Date', value: 'date' },
    { label: 'Amount', value: 'amount' },
    { label: 'Customer', value: 'customer' },
  ];

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const rows = this.all().filter((item) => {
      const matches = !q || item.id.toLowerCase().includes(q) || item.customer.toLowerCase().includes(q);
      return matches && (this.status() === 'All' || item.status === this.status());
    });
    const key = this.sort();
    return [...rows].sort((a, b) => {
      if (key === 'amount') return b.amount - a.amount;
      if (key === 'customer') return a.customer.localeCompare(b.customer);
      return b.date.localeCompare(a.date);
    });
  });
  readonly pages = computed(() => Math.max(1, Math.ceil(this.filtered().length / this.pageSize)));
  readonly rows = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.filtered().slice(start, start + this.pageSize);
  });

  constructor() {
    void this.api.list().then((items) => {
      this.all.set(items);
      this.loading.set(false);
    });
  }

  onQuery(value: string): void {
    this.query.set(value);
    this.page.set(1);
  }

  onStatus(value: string): void {
    this.status.set(value);
    this.page.set(1);
  }
}
