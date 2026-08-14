import { Injectable } from '@angular/core';
import seed from '../../data/mock/products.json';
import { ProductRecord } from '../models/admin.models';
import { loadStore, saveStore, wait } from '../mock/mock-store';

const KEY = 'reconiva_products';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private items = loadStore<ProductRecord>(KEY, seed as ProductRecord[]);

  list(): Promise<ProductRecord[]> {
    const seedItems = seed as ProductRecord[];
    this.items = loadStore<ProductRecord>(KEY, seedItems).map((item) => {
      if (item.image) return item;
      const fromSeed = seedItems.find((row) => row.id === item.id);
      return fromSeed?.image ? { ...item, image: fromSeed.image } : item;
    });
    return wait(this.items);
  }

  get(id: number): Promise<ProductRecord | undefined> {
    return wait(this.items.find((item) => item.id === id));
  }

  save(record: Omit<ProductRecord, 'id'> & { id?: number }): Promise<ProductRecord> {
    if (record.id) {
      this.items = this.items.map((item) => (item.id === record.id ? { ...item, ...record, id: record.id } : item));
      const saved = this.items.find((item) => item.id === record.id)!;
      saveStore(KEY, this.items);
      return wait(saved);
    }
    const created: ProductRecord = { ...record, id: Date.now(), rating: record.rating ?? 0 };
    this.items = [created, ...this.items];
    saveStore(KEY, this.items);
    return wait(created);
  }

  remove(id: number): Promise<void> {
    this.items = this.items.filter((item) => item.id !== id);
    saveStore(KEY, this.items);
    return wait(undefined);
  }
}
