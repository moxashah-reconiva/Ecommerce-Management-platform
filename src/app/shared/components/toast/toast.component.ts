import { Component, inject } from '@angular/core';
import { LucideCheck, LucideMinus } from '@lucide/angular';
import { ToastService } from '../../../core/ui/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [LucideCheck, LucideMinus],
  template: `
    <div class="pointer-events-none fixed top-[4.5rem] right-4 z-[70] flex w-[min(100%-2rem,20rem)] flex-col gap-2 lg:right-8">
      @for (item of toasts.items(); track item.id) {
        <div
          class="pointer-events-auto flex overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
          [class.toast-in]="!item.leaving"
          [class.toast-out]="item.leaving"
        >
          <span
            class="w-1 shrink-0"
            [class.bg-brand-600]="item.status !== 'Inactive'"
            [class.bg-slate-400]="item.status === 'Inactive'"
          ></span>
          <div class="flex items-center gap-3 px-3 py-2.5">
            <span
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
              [class.bg-brand-50]="item.status !== 'Inactive'"
              [class.text-brand-700]="item.status !== 'Inactive'"
              [class.bg-slate-100]="item.status === 'Inactive'"
              [class.text-slate-500]="item.status === 'Inactive'"
            >
              @if (item.status === 'Inactive') {
                <svg lucideMinus [size]="14"></svg>
              } @else {
                <svg lucideCheck [size]="14"></svg>
              }
            </span>
            <div class="min-w-0">
              <p class="text-sm font-medium text-slate-900">{{ item.title }}</p>
              @if (item.status) {
                <p
                  class="text-sm font-semibold"
                  [class.text-brand-700]="item.status === 'Active'"
                  [class.text-slate-500]="item.status !== 'Active'"
                >
                  {{ item.status }}
                </p>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class ToastComponent {
  readonly toasts = inject(ToastService);
}
