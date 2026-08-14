export interface DashboardStat {
  title: string;
  value: string;
  trend: string;
  trendDirection: 'up' | 'down' | 'neutral';
  description: string;
  icon: 'revenue' | 'orders' | 'customers' | 'products';
  tone: 'teal' | 'sky' | 'emerald' | 'cyan';
}

export interface SalesPoint {
  month: string;
  amount: number;
}

export interface OrderSummaryItem {
  label: string;
  count: number;
}

export interface RecentOrder {
  orderId: string;
  customer: string;
  email: string;
  product: string;
  date: string;
  amount: number;
  status: string;
}

export interface TopProduct {
  name: string;
  sku: string;
  sold: number;
  revenue: number;
  image: string;
}

export interface RecentCustomer {
  name: string;
  email: string;
  joined: string;
  status: string;
}

export const DASHBOARD_STATS: DashboardStat[] = [
  {
    title: 'Total Revenue',
    value: '₹8,26,500',
    trend: '+8.2%',
    trendDirection: 'up',
    description: '30 days',
    icon: 'revenue',
    tone: 'teal',
  },
  {
    title: 'Total Orders',
    value: '1,248',
    trend: '+3.1%',
    trendDirection: 'up',
    description: '30 days',
    icon: 'orders',
    tone: 'sky',
  },
  {
    title: 'Total Customers',
    value: '3,842',
    trend: '+12.4%',
    trendDirection: 'up',
    description: '30 days',
    icon: 'customers',
    tone: 'emerald',
  },
  {
    title: 'Total Products',
    value: '286',
    trend: '+1.8%',
    trendDirection: 'up',
    description: '30 days',
    icon: 'products',
    tone: 'cyan',
  },
];

export const SALES_OVERVIEW: SalesPoint[] = [
  { month: 'Jan', amount: 62000 },
  { month: 'Feb', amount: 71000 },
  { month: 'Mar', amount: 84000 },
  { month: 'Apr', amount: 78000 },
  { month: 'May', amount: 91000 },
  { month: 'Jun', amount: 102000 },
  { month: 'Jul', amount: 96000 },
  { month: 'Aug', amount: 114000 },
  { month: 'Sep', amount: 108000 },
  { month: 'Oct', amount: 121000 },
  { month: 'Nov', amount: 118000 },
  { month: 'Dec', amount: 132000 },
];

export const ORDER_SUMMARY: OrderSummaryItem[] = [
  { label: 'Pending', count: 24 },
  { label: 'Processing', count: 18 },
  { label: 'Shipped', count: 42 },
  { label: 'Delivered', count: 186 },
  { label: 'Cancelled', count: 24 },
];

export const RECENT_ORDERS: RecentOrder[] = [
  { orderId: 'RC-10482', customer: 'Neha Chauhan', email: 'neha.chauhan@email.com', product: 'Canvas Weekender', date: '2026-08-12', amount: 15490, status: 'Pending' },
  { orderId: 'RC-10481', customer: 'Lakshmi Das', email: 'lakshmi.das@email.com', product: 'Studio Desk Lamp', date: '2026-08-12', amount: 8990, status: 'Processing' },
  { orderId: 'RC-10480', customer: 'Arjun Mehta', email: 'arjun.mehta@email.com', product: 'Walnut Serving Board', date: '2026-08-11', amount: 21450, status: 'Shipped' },
  { orderId: 'RC-10479', customer: 'Riya Sen', email: 'riya.sen@email.com', product: 'Nordic Ceramic Mug', date: '2026-08-11', amount: 6490, status: 'Delivered' },
  { orderId: 'RC-10478', customer: 'Kabir Shah', email: 'kabir.shah@email.com', product: 'Linen Desk Organizer', date: '2026-08-10', amount: 11990, status: 'Cancelled' },
  { orderId: 'RC-10477', customer: 'Priya Nair', email: 'priya.nair@email.com', product: 'Canvas Weekender', date: '2026-08-10', amount: 28990, status: 'Delivered' },
];

export const TOP_PRODUCTS: TopProduct[] = [
  { name: 'Nordic Ceramic Mug', sku: 'RC-MUG-204', sold: 428, revenue: 64200, image: '/assets/products/mug.svg' },
  { name: 'Linen Desk Organizer', sku: 'RC-ORG-118', sold: 312, revenue: 93600, image: '/assets/products/organizer.svg' },
  { name: 'Walnut Serving Board', sku: 'RC-BRD-067', sold: 274, revenue: 109600, image: '/assets/products/board.svg' },
  { name: 'Canvas Weekender', sku: 'RC-BAG-331', sold: 198, revenue: 158400, image: '/assets/products/bag.svg' },
  { name: 'Studio Desk Lamp', sku: 'RC-LMP-090', sold: 176, revenue: 140800, image: '/assets/products/lamp.svg' },
];

export const RECENT_CUSTOMERS: RecentCustomer[] = [
  { name: 'Neha Chauhan', email: 'neha.chauhan@email.com', joined: '2026-08-12', status: 'Active' },
  { name: 'Lakshmi Das', email: 'lakshmi.das@email.com', joined: '2026-08-11', status: 'Active' },
  { name: 'Arjun Mehta', email: 'arjun.mehta@email.com', joined: '2026-08-10', status: 'Active' },
  { name: 'Riya Sen', email: 'riya.sen@email.com', joined: '2026-08-09', status: 'Inactive' },
  { name: 'Priya Nair', email: 'priya.nair@email.com', joined: '2026-08-08', status: 'Active' },
];
