import { Component, computed, input } from '@angular/core';

type BadgeTone = 'amber' | 'blue' | 'indigo' | 'green' | 'red' | 'slate';

const STATUS_TONES: Record<string, BadgeTone> = {
  pending: 'amber',
  processing: 'blue',
  shipped: 'indigo',
  delivered: 'green',
  cancelled: 'red',
  active: 'green',
  inactive: 'slate',
  approved: 'green',
  hidden: 'slate',
  paid: 'green',
  refunded: 'red',
};

const TONE_CLASSES: Record<BadgeTone, string> = {
  amber: 'bg-amber-50 text-amber-700',
  blue: 'bg-sky-50 text-sky-700',
  indigo: 'bg-brand-50 text-brand-700',
  green: 'bg-emerald-50 text-emerald-700',
  red: 'bg-rose-50 text-rose-700',
  slate: 'bg-slate-50 text-slate-600',
};

@Component({
  selector: 'app-status-badge',
  standalone: true,
  templateUrl: './status-badge.component.html',
})
export class StatusBadgeComponent {
  readonly status = input.required<string>();

  readonly classes = computed(() => {
    const key = this.status().trim().toLowerCase();
    return TONE_CLASSES[STATUS_TONES[key] ?? 'slate'];
  });
}
