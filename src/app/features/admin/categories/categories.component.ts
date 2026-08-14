import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '../../../core/catalog/category.service';
import { CategoryRecord } from '../../../core/models/admin.models';
import { ToastService } from '../../../core/ui/toast.service';
import { FilterBarComponent } from '../../../shared/components/filter-bar/filter-bar.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { RowActionsComponent } from '../../../shared/components/row-actions/row-actions.component';
import { SearchFieldComponent } from '../../../shared/components/search-field/search-field.component';
import { ToggleSwitchComponent } from '../../../shared/components/toggle-switch/toggle-switch.component';
import { LucidePlus } from '@lucide/angular';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [
    DatePipe,
    FormsModule,
    ReactiveFormsModule,
    FilterBarComponent,
    PageHeaderComponent,
    LoaderComponent,
    ModalComponent,
    PaginationComponent,
    RowActionsComponent,
    SearchFieldComponent,
    ToggleSwitchComponent,
    LucidePlus,
  ],
  templateUrl: './categories.component.html',
})
export class CategoriesComponent {
  private readonly api = inject(CategoryService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  readonly loading = signal(false);
  readonly query = signal('');
  readonly page = signal(1);
  readonly pageSize = 5;
  readonly all = signal<CategoryRecord[]>([]);
  readonly formOpen = signal(false);
  readonly editing = signal<CategoryRecord | null>(null);
  readonly removeId = signal<number | null>(null);

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    status: ['Active', Validators.required],
  });

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.all().filter((item) => !q || item.name.toLowerCase().includes(q));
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

  openAdd(): void {
    this.editing.set(null);
    this.form.reset({ name: '', status: 'Active' });
    this.formOpen.set(true);
  }

  openEdit(item: CategoryRecord): void {
    this.editing.set(item);
    this.form.reset({ name: item.name, status: item.status });
    this.formOpen.set(true);
  }

  async save(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    await this.api.save({ ...this.form.getRawValue(), id: this.editing()?.id });
    this.formOpen.set(false);
    await this.reload();
  }

  toggleStatus(item: CategoryRecord, status: string): void {
    if (item.status === status) return;
    this.all.update((rows) => rows.map((row) => (row.id === item.id ? { ...row, status } : row)));
    this.toast.status('Category', status);
    void this.api.save({ id: item.id, name: item.name, status });
  }

  async confirmRemove(): Promise<void> {
    const id = this.removeId();
    if (id == null) return;
    await this.api.remove(id);
    this.removeId.set(null);
    await this.reload();
  }
}
