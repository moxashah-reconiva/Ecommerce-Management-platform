import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideCheck, LucideEye, LucideEyeOff, LucidePencil, LucideTrash2 } from '@lucide/angular';

@Component({
  selector: 'app-row-actions',
  standalone: true,
  imports: [RouterLink, LucideEye, LucidePencil, LucideTrash2, LucideCheck, LucideEyeOff],
  template: `
    <div class="flex items-center gap-0.5">
      @if (viewHref(); as href) {
        <a [routerLink]="href" class="icon-btn" aria-label="View">
          <svg lucideEye [size]="14"></svg>
        </a>
      }
      @if (editHref(); as href) {
        <a [routerLink]="href" class="icon-btn" aria-label="Edit">
          <svg lucidePencil [size]="14"></svg>
        </a>
      }
      @if (showEdit()) {
        <button type="button" class="icon-btn" aria-label="Edit" (click)="edited.emit()">
          <svg lucidePencil [size]="14"></svg>
        </button>
      }
      @if (showApprove()) {
        <button type="button" class="icon-btn" aria-label="Approve" (click)="approved.emit()">
          <svg lucideCheck [size]="14"></svg>
        </button>
      }
      @if (showHide()) {
        <button type="button" class="icon-btn" aria-label="Hide" (click)="hidden.emit()">
          <svg lucideEyeOff [size]="14"></svg>
        </button>
      }
      @if (showDelete()) {
        <button type="button" class="icon-btn" aria-label="Delete" (click)="deleted.emit()">
          <svg lucideTrash2 [size]="14"></svg>
        </button>
      }
    </div>
  `,
})
export class RowActionsComponent {
  readonly viewHref = input<string | (string | number)[] | null>(null);
  readonly editHref = input<string | (string | number)[] | null>(null);
  readonly showEdit = input(false);
  readonly showDelete = input(false);
  readonly showApprove = input(false);
  readonly showHide = input(false);

  readonly edited = output<void>();
  readonly deleted = output<void>();
  readonly approved = output<void>();
  readonly hidden = output<void>();
}
