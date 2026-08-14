import { Injectable } from '@angular/core';
import seed from '../../data/mock/categories.json';
import { CategoryRecord } from '../models/admin.models';
import { loadStore, saveStore, wait } from '../mock/mock-store';

const KEY = 'reconiva_categories';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private items = loadStore<CategoryRecord>(KEY, seed as CategoryRecord[]);

  list(): Promise<CategoryRecord[]> {
    this.items = loadStore<CategoryRecord>(KEY, seed as CategoryRecord[]);
    return wait(this.items);
  }

  save(record: Omit<CategoryRecord, 'id' | 'created' | 'products'> & { id?: number }): Promise<CategoryRecord> {
    if (record.id) {
      this.items = this.items.map((item) =>
        item.id === record.id ? { ...item, name: record.name, status: record.status } : item,
      );
      saveStore(KEY, this.items);
      return wait(this.items.find((item) => item.id === record.id)!);
    }
    const created: CategoryRecord = {
      id: Date.now(),
      name: record.name,
      status: record.status,
      products: 0,
      created: new Date().toISOString().slice(0, 10),
    };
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
