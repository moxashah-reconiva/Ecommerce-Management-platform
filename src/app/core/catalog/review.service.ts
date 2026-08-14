import { Injectable } from '@angular/core';
import seed from '../../data/mock/reviews.json';
import { ReviewRecord } from '../models/admin.models';
import { loadStore, saveStore, wait } from '../mock/mock-store';

const KEY = 'reconiva_reviews';

@Injectable({ providedIn: 'root' })
export class ReviewService {
  private items = loadStore<ReviewRecord>(KEY, seed as ReviewRecord[]);

  list(): Promise<ReviewRecord[]> {
    this.items = loadStore<ReviewRecord>(KEY, seed as ReviewRecord[]);
    return wait(this.items);
  }

  setStatus(id: number, status: string): Promise<void> {
    this.items = this.items.map((item) => (item.id === id ? { ...item, status } : item));
    saveStore(KEY, this.items);
    return wait(undefined);
  }

  remove(id: number): Promise<void> {
    this.items = this.items.filter((item) => item.id !== id);
    saveStore(KEY, this.items);
    return wait(undefined);
  }
}
