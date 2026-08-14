import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReviewService } from '../../../core/catalog/review.service';
import { ReviewRecord } from '../../../core/models/admin.models';
import { ToastService } from '../../../core/ui/toast.service';
import { FilterBarComponent } from '../../../shared/components/filter-bar/filter-bar.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { RowActionsComponent } from '../../../shared/components/row-actions/row-actions.component';
import { SelectFieldComponent } from '../../../shared/components/select-field/select-field.component';
import { StarRatingComponent } from '../../../shared/components/star-rating/star-rating.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [
    DatePipe,
    FormsModule,
    FilterBarComponent,
    PageHeaderComponent,
    LoaderComponent,
    StatusBadgeComponent,
    ModalComponent,
    PaginationComponent,
    RowActionsComponent,
    SelectFieldComponent,
    StarRatingComponent,
  ],
  templateUrl: './reviews.component.html',
})
export class ReviewsComponent {
  private readonly api = inject(ReviewService);
  private readonly toast = inject(ToastService);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly rating = signal('All');
  readonly product = signal('All');
  readonly status = signal('All');
  readonly page = signal(1);
  readonly pageSize = 5;
  readonly all = signal<ReviewRecord[]>([]);
  readonly removeId = signal<number | null>(null);
  readonly ratingOptions = ['All', '5', '4', '3', '2', '1'];
  readonly statusOptions = ['All', 'Pending', 'Approved', 'Hidden'];

  readonly productOptions = computed(() => [
    'All',
    ...[...new Set(this.all().map((item) => item.product))],
  ]);

  readonly filtered = computed(() =>
    this.all().filter((item) => {
      const ratingOk = this.rating() === 'All' || String(item.rating) === this.rating();
      const productOk = this.product() === 'All' || item.product === this.product();
      const statusOk = this.status() === 'All' || item.status === this.status();
      return ratingOk && productOk && statusOk;
    }),
  );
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
      this.all.set(await this.api.list());
    } catch {
      this.error.set('Could not load reviews.');
    }
    this.loading.set(false);
  }

  onRating(value: string): void {
    this.rating.set(value);
    this.page.set(1);
  }

  onProduct(value: string): void {
    this.product.set(value);
    this.page.set(1);
  }

  onStatus(value: string): void {
    this.status.set(value);
    this.page.set(1);
  }

  async setStatus(id: number, status: string): Promise<void> {
    await this.api.setStatus(id, status);
    this.toast.status('Review', status);
    await this.reload();
  }

  async confirmRemove(): Promise<void> {
    const id = this.removeId();
    if (id == null) return;
    await this.api.remove(id);
    this.removeId.set(null);
    await this.reload();
  }
}
