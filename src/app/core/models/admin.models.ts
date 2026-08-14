export interface ProductRecord {
  id: number;
  sku: string;
  name: string;
  description: string;
  category: string;
  brand: string;
  price: number;
  discount: number;
  stock: number;
  rating: number;
  status: string;
  image?: string;
}

export interface CategoryRecord {
  id: number;
  name: string;
  products: number;
  status: string;
  created: string;
}

export interface OrderItem {
  name: string;
  qty: number;
  price: number;
  discount: number;
}

export interface OrderRecord {
  id: string;
  customer: string;
  email: string;
  phone: string;
  address: string;
  date: string;
  items: number;
  amount: number;
  shipping: number;
  tax: number;
  payment: string;
  status: string;
  products: OrderItem[];
}

export interface CustomerRecord {
  id: number;
  name: string;
  email: string;
  phone: string;
  location: string;
  address: string;
  orders: number;
  spent: number;
  status: string;
  joined: string;
}

export interface ReviewRecord {
  id: number;
  customer: string;
  product: string;
  rating: number;
  review: string;
  date: string;
  status: string;
}

export interface CouponRecord {
  id: number;
  code: string;
  type: string;
  value: number;
  minOrder: number;
  expiry: string;
  status: string;
}
