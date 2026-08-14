import { Component, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { LucideChevronDown } from '@lucide/angular';

export type SelectOption = string | { label: string; value: string };

@Component({
  selector: 'app-select-field',
  standalone: true,
  imports: [LucideChevronDown],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectFieldComponent),
      multi: true,
    },
  ],
  host: {
    class: 'inline-block',
    '[class.w-full]': 'wide()',
    '[class.block]': 'wide()',
  },
  template: `
    <div class="relative" [class]="wide() ? 'w-full' : 'w-40'">
      <button
        type="button"
        class="flex h-9 w-full items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 text-left text-sm font-medium text-slate-700 focus:border-brand-400 focus:outline-none"
        [class.border-brand-400]="open()"
        [disabled]="disabled()"
        (click)="toggle($event)"
      >
        <span class="truncate">{{ selectedLabel() }}</span>
        <svg lucideChevronDown class="shrink-0 text-slate-400 transition-transform" [class.rotate-180]="open()" [size]="14"></svg>
      </button>

      @if (open()) {
        <button type="button" class="fixed inset-0 z-20 cursor-default" aria-label="Close" (click)="open.set(false)"></button>
        <div class="absolute z-30 mt-0.5 w-full overflow-hidden rounded-lg border border-slate-200 bg-white p-0.5">
          @for (item of items(); track item.value) {
            <button
              type="button"
              class="w-full rounded-lg px-3 py-1.5 text-left text-sm font-medium text-slate-700 hover:bg-brand-100"
              (click)="choose(item.value)"
            >
              {{ item.label }}
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class SelectFieldComponent implements ControlValueAccessor {
  readonly options = input.required<SelectOption[]>();
  readonly wide = input(false);

  readonly open = signal(false);
  readonly value = signal('');
  readonly disabled = signal(false);

  readonly items = computed(() =>
    this.options().map((option) => (typeof option === 'string' ? { label: option, value: option } : option)),
  );

  readonly selectedLabel = computed(() => this.items().find((item) => item.value === this.value())?.label ?? this.value());

  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  toggle(event: Event): void {
    event.stopPropagation();
    if (this.disabled()) return;
    this.open.update((open) => !open);
  }

  choose(value: string): void {
    this.value.set(value);
    this.onChange(value);
    this.onTouched();
    this.open.set(false);
  }

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled.set(disabled);
  }
}
