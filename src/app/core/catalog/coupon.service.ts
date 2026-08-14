import { Injectable } from '@angular/core';
import seed from '../../data/mock/coupons.json';
import { CouponRecord } from '../models/admin.models';
import { loadStore, saveStore, wait } from '../mock/mock-store';

const KEY = 'reconiva_coupons';

@Injectable({ providedIn: 'root' })
export class CouponService {
  private items = loadStore<CouponRecord>(KEY, seed as CouponRecord[]);

  list(): Promise<CouponRecord[]> {
    this.items = loadStore<CouponRecord>(KEY, seed as CouponRecord[]);
    return wait(this.items);
  }

  save(record: Omit<CouponRecord, 'id'> & { id?: number }): Promise<CouponRecord> {
    if (record.id) {
      this.items = this.items.map((item) => (item.id === record.id ? { ...item, ...record, id: record.id } : item));
      saveStore(KEY, this.items);
      return wait(this.items.find((item) => item.id === record.id)!);
    }
    const created: CouponRecord = { ...record, id: Date.now() };
    this.items = [created, ...this.items];
    saveStore(KEY, this.items);
    return wait(created);
  }

  toggle(id: number): Promise<void> {
    this.items = this.items.map((item) =>
      item.id === id ? { ...item, status: item.status === 'Active' ? 'Inactive' : 'Active' } : item,
    );
    saveStore(KEY, this.items);
    return wait(undefined);
  }

  remove(id: number): Promise<void> {
    this.items = this.items.filter((item) => item.id !== id);
    saveStore(KEY, this.items);
    return wait(undefined);
  }
}
