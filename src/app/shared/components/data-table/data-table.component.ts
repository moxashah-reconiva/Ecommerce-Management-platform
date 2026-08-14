import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RowActionsComponent } from '../row-actions/row-actions.component';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';

export interface DataTableColumn {
  key: string;
  label: string;
  type?: 'text' | 'status' | 'currency' | 'date';
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [DatePipe, StatusBadgeComponent, RowActionsComponent],
  templateUrl: './data-table.component.html',
})
export class DataTableComponent {
  readonly columns = input.required<DataTableColumn[]>();
  readonly rows = input.required<Record<string, unknown>[]>();
  readonly actionLabel = input('View');
  readonly showActions = input(false);
  readonly emptyMessage = input('No records to display.');
  readonly viewLinkPrefix = input('');
  readonly viewLinkKey = input('id');

  readonly rowAction = output<Record<string, unknown>>();

  cellValue(row: Record<string, unknown>, key: string): unknown {
    return row[key];
  }

  asString(value: unknown): string {
    return value == null ? '' : String(value);
  }

  asNumber(value: unknown): number {
    return typeof value === 'number' ? value : Number(value);
  }

  asDate(value: unknown): string | number | Date {
    return value as string | number | Date;
  }

  asRupee(value: unknown): string {
    return '₹' + this.asNumber(value).toLocaleString('en-IN');
  }

  viewHref(row: Record<string, unknown>): (string | number)[] | null {
    if (!this.viewLinkPrefix()) return null;
    return [this.viewLinkPrefix(), this.asString(this.cellValue(row, this.viewLinkKey()))];
  }
}
