import { Component, effect, input, signal } from '@angular/core';
import { initials } from '../../../core/utils/format';

@Component({
  selector: 'app-thumb',
  standalone: true,
  template: `
    <span class="inline-flex shrink-0 overflow-hidden rounded-full bg-brand-100" [class]="size() === 'md' ? 'h-14 w-14' : 'h-8 w-8'">
      @if (src() && !broken()) {
        <img [src]="src()" [alt]="name()" class="h-full w-full object-cover" (error)="broken.set(true)" />
      } @else {
        <span class="flex h-full w-full items-center justify-center text-sm font-medium text-slate-700">{{ initials(name()) }}</span>
      }
    </span>
  `,
})
export class ThumbComponent {
  readonly src = input<string | undefined>('');
  readonly name = input('');
  readonly size = input<'sm' | 'md'>('sm');
  readonly broken = signal(false);
  readonly initials = initials;

  constructor() {
    effect(() => {
      this.src();
      this.broken.set(false);
    });
  }
}
