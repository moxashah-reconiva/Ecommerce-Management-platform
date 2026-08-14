import { Component, computed, input } from '@angular/core';
import { LucideStar } from '@lucide/angular';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [LucideStar],
  template: `
    <span class="inline-flex items-center gap-0.5" [attr.aria-label]="value() + ' out of ' + max()">
      @for (star of stars(); track star) {
        <svg
          lucideStar
          [size]="size()"
          [class]="star <= filled() ? 'fill-brand-500 stroke-brand-500 text-brand-500' : 'stroke-slate-200 text-slate-200'"
        ></svg>
      }
    </span>
  `,
})
export class StarRatingComponent {
  readonly value = input(0);
  readonly max = input(5);
  readonly size = input(14);

  readonly filled = computed(() => Math.round(this.value()));
  readonly stars = computed(() => Array.from({ length: this.max() }, (_, index) => index + 1));
}
