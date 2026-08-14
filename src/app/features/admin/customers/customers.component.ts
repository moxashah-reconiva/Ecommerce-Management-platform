import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../../core/catalog/customer.service';
import { CustomerRecord } from '../../../core/models/admin.models';
import { ToastService } from '../../../core/ui/toast.service';
import { initials, rupee } from '../../../core/utils/format';
import { FilterBarComponent } from '../../../shared/components/filter-bar/filter-bar.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { RowActionsComponent } from '../../../shared/components/row-actions/row-actions.component';
import { SearchFieldComponent } from '../../../shared/components/search-field/search-field.component';
import { SelectFieldComponent } from '../../../shared/components/select-field/select-field.component';
import { ToggleSwitchComponent } from '../../../shared/components/toggle-switch/toggle-switch.component';

@Component({
  selector: 'app-customers',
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
    ToggleSwitchComponent,
  ],
  templateUrl: './customers.component.html',
})
export class CustomersComponent {
  private readonly api = inject(CustomerService);
  private readonly toast = inject(ToastService);
  readonly loading = signal(false);
  readonly query = signal('');
  readonly status = signal('All');
  readonly sort = signal('name');
  readonly page = signal(1);
  readonly pageSize = 5;
  readonly all = signal<CustomerRecord[]>([]);
  readonly initials = initials;
  readonly rupee = rupee;
  readonly statusOptions = ['All', 'Active', 'Inactive'];
  readonly sortOptions = [
    { label: 'Name', value: 'name' },
    { label: 'Spent', value: 'spent' },
    { label: 'Orders', value: 'orders' },
    { label: 'Joined', value: 'joined' },
  ];

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const rows = this.all().filter((item) => {
      const matches = !q || item.name.toLowerCase().includes(q) || item.email.toLowerCase().includes(q);
      return matches && (this.status() === 'All' || item.status === this.status());
    });
    const key = this.sort();
    return [...rows].sort((a, b) => {
      if (key === 'spent') return b.spent - a.spent;
      if (key === 'orders') return b.orders - a.orders;
      if (key === 'joined') return b.joined.localeCompare(a.joined);
      return a.name.localeCompare(b.name);
    });
  });
  readonly pages = computed(() => Math.max(1, Math.ceil(this.filtered().length / this.pageSize)));
  readonly rows = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.filtered().slice(start, start + this.pageSize);
  });

  constructor() {
    void this.reload();
  }

  async reload(): Promise<void> {
    this.all.set(await this.api.list());
    this.loading.set(false);
  }

  onQuery(value: string): void {
    this.query.set(value);
    this.page.set(1);
  }

  onStatusFilter(value: string): void {
    this.status.set(value);
    this.page.set(1);
  }

  toggleStatus(item: CustomerRecord, status: string): void {
    if (item.status === status) return;
    this.all.update((rows) => rows.map((row) => (row.id === item.id ? { ...row, status } : row)));
    this.toast.status('Customer', status);
    void this.api.setStatus(item.id, status);
  }
}
