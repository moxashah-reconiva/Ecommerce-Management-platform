import { Component, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-toggle-switch',
  standalone: true,
  host: { class: 'inline-flex align-middle' },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ToggleSwitchComponent),
      multi: true,
    },
  ],
  template: `
    <button
      type="button"
      class="inline-flex items-center gap-2"
      [disabled]="disabled()"
      [attr.aria-pressed]="on()"
      (click)="toggle()"
    >
      <span
        class="relative h-5 w-9 shrink-0 rounded-full transition-colors duration-200"
        [class.bg-brand-600]="on()"
        [class.bg-slate-200]="!on()"
      >
        <span
          class="toggle-knob absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white"
          [class.translate-x-4]="on()"
        ></span>
      </span>
    </button>
  `,
})
export class ToggleSwitchComponent implements ControlValueAccessor {
  readonly onValue = input('Active');
  readonly offValue = input('Inactive');

  readonly on = signal(true);
  readonly disabled = signal(false);

  readonly value = computed(() => (this.on() ? this.onValue() : this.offValue()));

  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  toggle(): void {
    if (this.disabled()) return;
    this.on.update((value) => !value);
    this.onChange(this.value());
    this.onTouched();
  }

  writeValue(value: string | boolean | null): void {
    if (typeof value === 'boolean') {
      this.on.set(value);
      return;
    }
    this.on.set(value !== this.offValue());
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
