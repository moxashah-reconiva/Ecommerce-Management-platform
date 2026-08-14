import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OrderService } from '../../../core/catalog/order.service';
import { OrderRecord } from '../../../core/models/admin.models';
import { rupee } from '../../../core/utils/format';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [RouterLink, LoaderComponent, StatusBadgeComponent],
  templateUrl: './order-detail.component.html',
})
export class OrderDetailComponent {
  private readonly api = inject(OrderService);
  private readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id') ?? '';

  readonly loading = signal(false);
  readonly item = signal<OrderRecord | null>(null);
  readonly rupee = rupee;

  constructor() {
    void this.reload();
  }

  async reload(): Promise<void> {
    this.item.set((await this.api.get(this.id)) ?? null);
    this.loading.set(false);
  }

  next(): string | null {
    const current = this.item()?.status;
    return current ? this.api.nextStatus(current) : null;
  }

  async advance(): Promise<void> {
    const next = this.next();
    if (!next) return;
    await this.api.updateStatus(this.id, next);
    await this.reload();
  }

  async cancel(): Promise<void> {
    await this.api.updateStatus(this.id, 'Cancelled');
    await this.reload();
  }
}
