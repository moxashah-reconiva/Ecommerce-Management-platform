import { Component, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { LucideSearch } from '@lucide/angular';

@Component({
  selector: 'app-search-field',
  standalone: true,
  imports: [LucideSearch],
  host: {
    class: 'inline-block',
    '[class.w-full]': 'wide()',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SearchFieldComponent),
      multi: true,
    },
  ],
  template: `
    <label class="relative block" [class]="wide() ? 'w-full' : 'w-72'">
      <span class="sr-only">{{ placeholder() }}</span>
      <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
        <svg lucideSearch [size]="15"></svg>
      </span>
      <input
        type="search"
        class="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm font-medium text-slate-700 outline-none placeholder:font-medium placeholder:text-slate-400 focus:border-brand-400 focus:bg-white"
        [placeholder]="placeholder()"
        [value]="value()"
        [disabled]="disabled()"
        (input)="onInput($event)"
      />
    </label>
  `,
})
export class SearchFieldComponent implements ControlValueAccessor {
  readonly placeholder = input('Search');
  readonly wide = input(false);

  readonly value = signal('');
  readonly disabled = signal(false);

  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  onInput(event: Event): void {
    const next = (event.target as HTMLInputElement).value;
    this.value.set(next);
    this.onChange(next);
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
