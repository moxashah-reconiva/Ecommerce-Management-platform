import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="space-y-5">
      <h1 class="text-xl font-semibold text-slate-900">Page not found</h1>
      <article class="rounded-lg border border-slate-200 bg-white p-5">
        <p class="text-sm font-medium text-slate-700">This admin page does not exist.</p>
        <div class="mt-4">
          <a routerLink="/admin/dashboard" class="btn-primary">Back to dashboard</a>
        </div>
      </article>
    </div>
  `,
})
export class NotFoundComponent {}
