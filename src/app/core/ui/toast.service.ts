import { Injectable, signal } from '@angular/core';

export interface ToastItem {
  id: number;
  title: string;
  status?: string;
  leaving: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly items = signal<ToastItem[]>([]);

  show(message: string): void {
    this.push({ title: message });
  }

  status(entity: string, value: string): void {
    this.push({ title: `${entity} status`, status: value });
  }

  private push(item: Pick<ToastItem, 'title' | 'status'>): void {
    const id = Date.now() + Math.floor(Math.random() * 10);
    this.items.update((items) => [...items, { id, leaving: false, ...item }]);
    window.setTimeout(() => this.beginLeave(id), 1800);
  }

  beginLeave(id: number): void {
    this.items.update((items) => items.map((item) => (item.id === id ? { ...item, leaving: true } : item)));
    window.setTimeout(() => this.dismiss(id), 320);
  }

  dismiss(id: number): void {
    this.items.update((items) => items.filter((item) => item.id !== id));
  }
}
