import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/catalog/product.service';
import { ProductRecord } from '../../../core/models/admin.models';
import { ToastService } from '../../../core/ui/toast.service';
import { rupee } from '../../../core/utils/format';
import { FilterBarComponent } from '../../../shared/components/filter-bar/filter-bar.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { RowActionsComponent } from '../../../shared/components/row-actions/row-actions.component';
import { SearchFieldComponent } from '../../../shared/components/search-field/search-field.component';
import { SelectFieldComponent } from '../../../shared/components/select-field/select-field.component';
import { StarRatingComponent } from '../../../shared/components/star-rating/star-rating.component';
import { ThumbComponent } from '../../../shared/components/thumb/thumb.component';
import { ToggleSwitchComponent } from '../../../shared/components/toggle-switch/toggle-switch.component';
import { LucidePlus } from '@lucide/angular';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    RouterLink,
    FormsModule,
    FilterBarComponent,
    PageHeaderComponent,
    LoaderComponent,
    PaginationComponent,
    ModalComponent,
    RowActionsComponent,
    SearchFieldComponent,
    SelectFieldComponent,
    ToggleSwitchComponent,
    StarRatingComponent,
    ThumbComponent,
    LucidePlus,
  ],
  templateUrl: './products.component.html',
})
export class ProductsComponent {
  private readonly productsApi = inject(ProductService);
  private readonly toast = inject(ToastService);

  readonly loading = signal(false);
  readonly error = signal('');
  readonly query = signal('');
  readonly status = signal('All');
  readonly sort = signal('newest');
  readonly page = signal(1);
  readonly pageSize = 5;
  readonly all = signal<ProductRecord[]>([]);
  readonly removeId = signal<number | null>(null);
  readonly statusOptions = ['All', 'Active', 'Inactive'];
  readonly sortOptions = [
    { label: 'Newest', value: 'newest' },
    { label: 'Name', value: 'name' },
    { label: 'Price', value: 'price' },
    { label: 'Stock', value: 'stock' },
  ];

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    let rows = this.all().filter((item) => {
      const matchesQuery = !q || item.name.toLowerCase().includes(q) || item.sku.toLowerCase().includes(q);
      const matchesStatus = this.status() === 'All' || item.status === this.status();
      return matchesQuery && matchesStatus;
    });
    const key = this.sort();
    rows = [...rows].sort((a, b) => {
      if (key === 'price') return a.price - b.price;
      if (key === 'stock') return a.stock - b.stock;
      if (key === 'newest') return b.id - a.id;
      return a.name.localeCompare(b.name);
    });
    return rows;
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
    this.error.set('');
    try {
      this.all.set(await this.productsApi.list());
    } catch {
      this.error.set('Could not load products.');
    }
    this.loading.set(false);
  }

  rupee = rupee;

  onQuery(value: string): void {
    this.query.set(value);
    this.page.set(1);
  }

  onStatusFilter(value: string): void {
    this.status.set(value);
    this.page.set(1);
  }

  toggleStatus(item: ProductRecord, status: string): void {
    if (item.status === status) return;
    this.all.update((rows) => rows.map((row) => (row.id === item.id ? { ...row, status } : row)));
    this.toast.status('Product', status);
    void this.productsApi.save({ ...item, status });
  }

  confirmRemove(): void {
    const id = this.removeId();
    if (id == null) return;
    void this.productsApi.remove(id).then(() => {
      this.removeId.set(null);
      return this.reload();
    });
  }
}
