import { Component, input } from '@angular/core';

@Component({
  selector: 'app-logo',
  standalone: true,
  templateUrl: './logo.component.html',
})
export class LogoComponent {
  readonly showName = input(true);
  readonly showTagline = input(false);
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly variant = input<'light' | 'dark'>('dark');
}
