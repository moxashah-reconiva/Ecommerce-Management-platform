import { Component, computed, input } from '@angular/core';

export type StatCardTone = 'teal' | 'sky' | 'emerald' | 'cyan';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  templateUrl: './stat-card.component.html',
})
export class StatCardComponent {
  readonly title = input.required<string>();
  readonly value = input.required<string>();
  readonly trend = input<string>();
  readonly trendDirection = input<'up' | 'down' | 'neutral'>('neutral');
  readonly description = input<string>();
  readonly tone = input<StatCardTone>('teal');

  private readonly tones: Record<StatCardTone, { shell: string; wash: string; icon: string }> = {
    teal: {
      shell: 'border-brand-100',
      wash: 'bg-linear-to-r from-brand-200 via-brand-50 to-white',
      icon: 'bg-brand-50 text-brand-700',
    },
    sky: {
      shell: 'border-sky-100',
      wash: 'bg-linear-to-r from-sky-200 via-sky-50 to-white',
      icon: 'bg-sky-50 text-sky-700',
    },
    emerald: {
      shell: 'border-emerald-100',
      wash: 'bg-linear-to-r from-emerald-200 via-emerald-50 to-white',
      icon: 'bg-emerald-50 text-emerald-700',
    },
    cyan: {
      shell: 'border-cyan-100',
      wash: 'bg-linear-to-r from-cyan-200 via-cyan-50 to-white',
      icon: 'bg-cyan-50 text-cyan-700',
    },
  };

  readonly shellClass = computed(() => this.tones[this.tone()].shell);
  readonly washClass = computed(() => this.tones[this.tone()].wash);
  readonly iconClass = computed(() => this.tones[this.tone()].icon);
  readonly trendClass = computed(() => {
    if (this.trendDirection() === 'up') return 'text-brand-700';
    if (this.trendDirection() === 'down') return 'text-rose-600';
    return 'text-slate-500';
  });
}
