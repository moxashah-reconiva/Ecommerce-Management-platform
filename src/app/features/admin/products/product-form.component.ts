import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../../core/catalog/product.service';
import { ToastService } from '../../../core/ui/toast.service';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { SelectFieldComponent } from '../../../shared/components/select-field/select-field.component';
import { ToggleSwitchComponent } from '../../../shared/components/toggle-switch/toggle-switch.component';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, LoaderComponent, SelectFieldComponent, ToggleSwitchComponent],
  templateUrl: './product-form.component.html',
})
export class ProductFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productsApi = inject(ProductService);
  private readonly toast = inject(ToastService);

  readonly id = Number(this.route.snapshot.paramMap.get('id'));
  readonly isEdit = Number.isFinite(this.id) && this.id > 0 && this.route.snapshot.url.at(-1)?.path === 'edit';
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly categoryOptions = ['Home', 'Office', 'Kitchen', 'Travel'];

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(1)]],
    discount: [0, [Validators.min(0), Validators.max(90)]],
    category: ['Home', Validators.required],
    brand: ['Reconiva', Validators.required],
    stock: [0, [Validators.required, Validators.min(0)]],
    status: ['Active', Validators.required],
    sku: [''],
    image: [''],
  });

  constructor() {
    if (this.isEdit) {
      void this.productsApi.get(this.id).then((item) => {
        if (item) {
          this.form.patchValue(item);
        }
        this.loading.set(false);
      });
    }
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const value = this.form.getRawValue();
    const existing = this.isEdit ? await this.productsApi.get(this.id) : undefined;
    await this.productsApi.save({
      ...value,
      id: this.isEdit ? this.id : undefined,
      sku: value.sku || `RC-${Date.now().toString().slice(-6)}`,
      rating: existing?.rating ?? 0,
    });
    this.toast.show(this.isEdit ? 'Product updated' : 'Product added');
    this.saving.set(false);
    void this.router.navigateByUrl('/admin/products');
  }
}
