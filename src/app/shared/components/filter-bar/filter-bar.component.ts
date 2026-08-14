import { Component } from '@angular/core';

@Component({
  selector: 'app-filter-bar',
  standalone: true,
  template: `
    <div class="mb-4 flex flex-wrap items-center gap-2">
      <ng-content />
    </div>
  `,
})
export class FilterBarComponent {}
