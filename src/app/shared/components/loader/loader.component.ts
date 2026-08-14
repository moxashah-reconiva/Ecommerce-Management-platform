import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loader',
  standalone: true,
  templateUrl: './loader.component.html',
})
export class LoaderComponent {
  readonly label = input('Loading...');
  readonly size = input<'sm' | 'md'>('md');
  readonly overlay = input(false);
}
