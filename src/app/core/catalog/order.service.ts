import { Injectable } from '@angular/core';
import seed from '../../data/mock/orders.json';
import { OrderRecord } from '../models/admin.models';
import { loadStore, saveStore, wait } from '../mock/mock-store';

const KEY = 'reconiva_orders';
const FLOW = ['Pending', 'Processing', 'Shipped', 'Delivered'];

@Injectable({ providedIn: 'root' })
export class OrderService {
  private items = loadStore<OrderRecord>(KEY, seed as OrderRecord[]);

  list(): Promise<OrderRecord[]> {
    this.items = loadStore<OrderRecord>(KEY, seed as OrderRecord[]);
    return wait(this.items);
  }

  get(id: string): Promise<OrderRecord | undefined> {
    return wait(this.items.find((item) => item.id === id));
  }

  updateStatus(id: string, status: string): Promise<OrderRecord | undefined> {
    this.items = this.items.map((item) => (item.id === id ? { ...item, status } : item));
    saveStore(KEY, this.items);
    return this.get(id);
  }

  nextStatus(current: string): string | null {
    if (current === 'Cancelled' || current === 'Delivered') {
      return null;
    }
    const index = FLOW.indexOf(current);
    return index >= 0 ? (FLOW[index + 1] ?? null) : null;
  }
}
