import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideArrowUpRight,
  LucideIndianRupee,
  LucidePackage,
  LucideShoppingBag,
  LucideUsers,
} from '@lucide/angular';
import { DataTableColumn, DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { ThumbComponent } from '../../../shared/components/thumb/thumb.component';
import {
  DASHBOARD_STATS,
  ORDER_SUMMARY,
  RECENT_CUSTOMERS,
  RECENT_ORDERS,
  SALES_OVERVIEW,
  TOP_PRODUCTS,
} from './dashboard.data';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    DatePipe,
    RouterLink,
    PageHeaderComponent,
    StatCardComponent,
    StatusBadgeComponent,
    DataTableComponent,
    ThumbComponent,
    LucideIndianRupee,
    LucideShoppingBag,
    LucideUsers,
    LucidePackage,
    LucideArrowUpRight,
  ],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  readonly stats = DASHBOARD_STATS;
  readonly sales = SALES_OVERVIEW;
  readonly orderSummary = ORDER_SUMMARY;
  readonly recentOrders = RECENT_ORDERS as unknown as Record<string, unknown>[];
  readonly topProducts = TOP_PRODUCTS;
  readonly recentCustomers = RECENT_CUSTOMERS;
  readonly maxSale = Math.max(...SALES_OVERVIEW.map((point) => point.amount));
  readonly orderTotal = ORDER_SUMMARY.reduce((sum, item) => sum + item.count, 0);
  readonly donutRadius = 54;
  readonly donutCircumference = 2 * Math.PI * this.donutRadius;
  readonly donutSegments = this.buildDonutSegments();
  readonly chartWidth = 640;
  readonly chartHeight = 200;
  readonly chartPoints = this.buildChartPoints();
  readonly chartLine = this.buildSmoothPath(this.chartPoints);
  readonly chartArea = `${this.chartLine} L ${this.chartPoints.at(-1)?.x ?? 0} ${this.chartHeight} L ${this.chartPoints[0]?.x ?? 0} ${this.chartHeight} Z`;
  readonly latestSale = this.sales[this.sales.length - 1] ?? this.sales[0];

  readonly orderColumns: DataTableColumn[] = [
    { key: 'orderId', label: 'Order ID' },
    { key: 'customer', label: 'Customer' },
    { key: 'date', label: 'Date', type: 'date' },
    { key: 'amount', label: 'Amount', type: 'currency' },
    { key: 'status', label: 'Status', type: 'status' },
  ];

  private buildChartPoints(): { x: number; y: number; month: string; amount: number }[] {
    const width = this.chartWidth;
    const height = this.chartHeight;
    const padX = 18;
    const padY = 18;
    const span = Math.max(this.sales.length - 1, 1);

    return this.sales.map((point, index) => ({
      x: padX + (index * (width - padX * 2)) / span,
      y: padY + (1 - point.amount / this.maxSale) * (height - padY * 2),
      month: point.month,
      amount: point.amount,
    }));
  }

  private buildSmoothPath(points: { x: number; y: number }[]): string {
    if (!points.length) {
      return '';
    }

    let path = `M ${points[0].x} ${points[0].y}`;

    for (let index = 0; index < points.length - 1; index += 1) {
      const previous = points[index === 0 ? index : index - 1];
      const current = points[index];
      const next = points[index + 1];
      const after = points[index + 2] ?? next;
      const control1x = current.x + (next.x - previous.x) / 6;
      const control1y = current.y + (next.y - previous.y) / 6;
      const control2x = next.x - (after.x - current.x) / 6;
      const control2y = next.y - (after.y - current.y) / 6;
      path += ` C ${control1x} ${control1y}, ${control2x} ${control2y}, ${next.x} ${next.y}`;
    }

    return path;
  }

  private buildDonutSegments(): {
    label: string;
    count: number;
    color: string;
    dash: string;
    offset: number;
    delay: number;
  }[] {
    const colors = ['#99f6e4', '#2dd4bf', '#14b8a6', '#0d9488', '#cbd5e1'];
    let offset = 0;

    return this.orderSummary.map((item, index) => {
      const length = (item.count / this.orderTotal) * this.donutCircumference;
      const segment = {
        label: item.label,
        count: item.count,
        color: colors[index] ?? '#0d9488',
        dash: `${length} ${this.donutCircumference}`,
        offset: -offset,
        delay: index * 120,
      };
      offset += length;
      return segment;
    });
  }

  rupee(value: number): string {
    return '₹' + value.toLocaleString('en-IN');
  }

  initials(name: string): string {
    return name
      .split(' ')
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  }
}
