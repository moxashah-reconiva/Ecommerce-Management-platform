import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideDownload } from '@lucide/angular';
import monthlySeed from '../../../data/mock/sales-monthly.json';
import { CustomerService } from '../../../core/catalog/customer.service';
import { OrderService } from '../../../core/catalog/order.service';
import { ProductService } from '../../../core/catalog/product.service';
import { CustomerRecord, OrderRecord, ProductRecord } from '../../../core/models/admin.models';
import { compactRupee, rupee } from '../../../core/utils/format';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { SelectFieldComponent } from '../../../shared/components/select-field/select-field.component';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [FormsModule, LoaderComponent, PageHeaderComponent, SelectFieldComponent, LucideDownload],
  templateUrl: './reports.component.html',
})
export class ReportsComponent {
  private readonly ordersApi = inject(OrderService);
  private readonly productsApi = inject(ProductService);
  private readonly customersApi = inject(CustomerService);

  readonly loading = signal(false);
  readonly error = signal('');
  readonly tab = signal<'sales' | 'products' | 'customers'>('sales');
  readonly range = signal('All');
  readonly category = signal('All');
  readonly orders = signal<OrderRecord[]>([]);
  readonly products = signal<ProductRecord[]>([]);
  readonly customers = signal<CustomerRecord[]>([]);
  readonly rupee = rupee;
  readonly compactRupee = compactRupee;
  readonly monthly = monthlySeed as { month: string; amount: number }[];
  readonly rangeOptions = [
    { label: 'All dates', value: 'All' },
    { label: 'Last 7 days', value: '7' },
    { label: 'Last 30 days', value: '30' },
    { label: 'August', value: 'Aug' },
  ];

  readonly categoryOptions = computed(() => [
    { label: 'All categories', value: 'All' },
    ...[...new Set(this.products().map((item) => item.category))].map((value) => ({ label: value, value })),
  ]);

  readonly rangedOrders = computed(() => {
    const range = this.range();
    const category = this.category();
    const products = this.products();
    return this.orders().filter((order) => {
      const inRange =
        range === 'All' ||
        (range === '7' && order.date >= '2026-08-07') ||
        (range === '30' && order.date >= '2026-07-14') ||
        (range === 'Aug' && order.date.startsWith('2026-08'));
      if (!inRange) return false;
      if (category === 'All') return true;
      return order.products.some((line) => products.find((item) => item.name === line.name)?.category === category);
    });
  });

  readonly salesTotal = computed(() => this.rangedOrders().reduce((sum, order) => sum + order.amount, 0));
  readonly orderTotal = computed(() => this.rangedOrders().length);
  readonly averageOrder = computed(() => (this.orderTotal() ? Math.round(this.salesTotal() / this.orderTotal()) : 0));
  readonly salesMax = computed(() => Math.max(...this.monthly.map((item) => item.amount), 1));

  readonly statusCounts = computed(() => {
    const labels = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    const colors = ['#99f6e4', '#2dd4bf', '#14b8a6', '#0d9488', '#cbd5e1'];
    const total = this.rangedOrders().length || 1;
    return labels.map((label, index) => {
      const count = this.rangedOrders().filter((order) => order.status === label).length;
      return { label, count, color: colors[index], pct: (count / total) * 100 };
    });
  });

  readonly soldMap = computed(() => {
    const sold = new Map<string, number>();
    for (const order of this.rangedOrders()) {
      for (const line of order.products) {
        sold.set(line.name, (sold.get(line.name) ?? 0) + line.qty);
      }
    }
    return sold;
  });

  readonly filteredProducts = computed(() => {
    const category = this.category();
    return this.products().filter((item) => category === 'All' || item.category === category);
  });

  readonly topProducts = computed(() => {
    const sold = this.soldMap();
    return this.filteredProducts()
      .map((item) => ({ ...item, sold: sold.get(item.name) ?? 0 }))
      .sort((a, b) => b.sold - a.sold)
      .slice(0, 6);
  });
  readonly productMax = computed(() => Math.max(...this.topProducts().map((item) => item.sold), 1));
  readonly lowStock = computed(() =>
    this.filteredProducts()
      .filter((item) => item.stock <= 20)
      .sort((a, b) => a.stock - b.stock),
  );
  readonly categorySales = computed(() => {
    const sold = this.soldMap();
    const totals = new Map<string, number>();
    for (const product of this.filteredProducts()) {
      const units = sold.get(product.name) ?? 0;
      totals.set(product.category, (totals.get(product.category) ?? 0) + units * product.price);
    }
    return [...totals.entries()]
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount);
  });
  readonly categoryMax = computed(() => Math.max(...this.categorySales().map((item) => item.amount), 1));

  readonly newCustomers = computed(() => this.customers().filter((item) => item.joined >= '2026-08-01').length);
  readonly returningCustomers = computed(() => this.customers().filter((item) => item.orders > 1).length);
  readonly topCustomers = computed(() => [...this.customers()].sort((a, b) => b.spent - a.spent).slice(0, 6));
  readonly customerMax = computed(() => Math.max(...this.topCustomers().map((item) => item.spent), 1));

  constructor() {
    void this.reload();
  }

  async reload(): Promise<void> {
    this.error.set('');
    try {
      const [orders, products, customers] = await Promise.all([
        this.ordersApi.list(),
        this.productsApi.list(),
        this.customersApi.list(),
      ]);
      this.orders.set(orders);
      this.products.set(products);
      this.customers.set(customers);
    } catch {
      this.error.set('Could not load reports.');
    }
    this.loading.set(false);
  }

  colHeight(value: number, max: number): string {
    return `${Math.max((value / max) * 100, 8)}%`;
  }

  exportCsv(): void {
    const rows =
      this.tab() === 'sales'
        ? [['Order', 'Customer', 'Amount', 'Status'], ...this.rangedOrders().map((item) => [item.id, item.customer, String(item.amount), item.status])]
        : this.tab() === 'products'
          ? [['Product', 'Sold', 'Stock', 'Price'], ...this.topProducts().map((item) => [item.name, String(item.sold), String(item.stock), String(item.price)])]
          : [['Customer', 'Orders', 'Spent'], ...this.topCustomers().map((item) => [item.name, String(item.orders), String(item.spent)])];
    const blob = new Blob([rows.map((row) => row.join(',')).join('\n')], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${this.tab()}-report.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }
}
