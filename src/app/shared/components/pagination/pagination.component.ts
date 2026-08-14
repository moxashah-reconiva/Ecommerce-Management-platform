import { Component, computed, input, output } from '@angular/core';
import { LucideChevronLeft, LucideChevronRight } from '@lucide/angular';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [LucideChevronLeft, LucideChevronRight],
  template: `
    @if (visible()) {
      <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm font-medium text-slate-500">Showing {{ from() }}–{{ to() }} of {{ total() }}</p>
        <div class="flex items-center gap-1">
          <button
            type="button"
            class="icon-btn"
            aria-label="Previous page"
            [disabled]="page() <= 1"
            (click)="changed.emit(page() - 1)"
          >
            <svg lucideChevronLeft [size]="16"></svg>
          </button>

          @for (item of pageList(); track $index) {
            @if (item === '…') {
              <span class="px-1 text-sm font-medium text-slate-400">…</span>
            } @else {
              <button
                type="button"
                class="inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-sm font-medium transition-colors"
                [class.bg-brand-600]="item === page()"
                [class.text-white]="item === page()"
                [class.text-slate-700]="item !== page()"
                [class.hover:bg-brand-100]="item !== page()"
                [class.hover:text-brand-800]="item !== page()"
                (click)="go(item)"
              >
                {{ item }}
              </button>
            }
          }

          <button
            type="button"
            class="icon-btn"
            aria-label="Next page"
            [disabled]="page() >= pages()"
            (click)="changed.emit(page() + 1)"
          >
            <svg lucideChevronRight [size]="16"></svg>
          </button>
        </div>
      </div>
    }
  `,
})
export class PaginationComponent {
  readonly page = input(1);
  readonly pages = input(1);
  readonly total = input(0);
  readonly pageSize = input(5);
  readonly changed = output<number>();
  readonly visible = computed(() => this.total() > 0);
  readonly from = computed(() => (this.total() === 0 ? 0 : (this.page() - 1) * this.pageSize() + 1));
  readonly to = computed(() => Math.min(this.page() * this.pageSize(), this.total()));

  go(item: number | '…'): void {
    if (item === '…') return;
    this.changed.emit(item);
  }

  readonly pageList = computed(() => {
    const total = this.pages();
    const current = this.page();
    if (total <= 5) {
      return Array.from({ length: total }, (_, index) => index + 1);
    }
    const items: Array<number | '…'> = [1];
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    if (start > 2) items.push('…');
    for (let value = start; value <= end; value += 1) items.push(value);
    if (end < total - 1) items.push('…');
    items.push(total);
    return items;
  });
}
