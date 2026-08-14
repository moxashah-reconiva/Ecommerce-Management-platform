import { Injectable } from '@angular/core';
import seed from '../../data/mock/customers.json';
import { CustomerRecord } from '../models/admin.models';
import { loadStore, saveStore, wait } from '../mock/mock-store';

const KEY = 'reconiva_customers';

@Injectable({ providedIn: 'root' })
export class CustomerService {
  private items = loadStore<CustomerRecord>(KEY, seed as CustomerRecord[]);

  list(): Promise<CustomerRecord[]> {
    this.items = loadStore<CustomerRecord>(KEY, seed as CustomerRecord[]);
    return wait(this.items);
  }

  get(id: number): Promise<CustomerRecord | undefined> {
    return wait(this.items.find((item) => item.id === id));
  }

  setStatus(id: number, status: string): Promise<void> {
    this.items = this.items.map((item) => (item.id === id ? { ...item, status } : item));
    saveStore(KEY, this.items);
    return wait(undefined);
  }
}
