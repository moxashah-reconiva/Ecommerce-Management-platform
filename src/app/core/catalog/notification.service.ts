import { Injectable, computed, signal } from '@angular/core';
import seed from '../../data/mock/notifications.json';

export interface Notice {
  id: number;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
  kind: string;
  link: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly items = signal<Notice[]>(structuredClone(seed as Notice[]));
  readonly unreadCount = computed(() => this.items().filter((item) => item.unread).length);

  markAllRead(): void {
    this.items.update((items) => items.filter((item) => !item.unread));
  }

  markRead(id: number): void {
    this.items.update((items) => items.filter((item) => item.id !== id || !item.unread));
  }
}
