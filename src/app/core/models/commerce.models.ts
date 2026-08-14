export interface Product {
  id: number;
  name: string;
  sku: string;
  description: string;
  category: string;
  brand: string;
  price: number;
  discount: number;
  stock: number;
  rating: number;
  status: 'Active' | 'Inactive';
  image: string;
  reviews: number;
}

export interface Category {
  id: number;
  name: string;
  products: number;
  status: 'Active' | 'Inactive';
  createdAt: string;
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  discount: number;
}

export interface StoreOrder {
  id: string;
  customer: string;
  email: string;
  phone: string;
  address: string;
  date: string;
  items: OrderItem[];
  itemCount: number;
  amount: number;
  shipping: number;
  tax: number;
  payment: 'Paid' | 'Pending' | 'Failed';
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  location: string;
  address: string;
  orders: number;
  spending: number;
  status: 'Active' | 'Inactive';
  joined: string;
}

export interface Review {
  id: number;
  customer: string;
  product: string;
  rating: number;
  review: string;
  date: string;
  status: 'Approved' | 'Pending' | 'Hidden';
}

export interface Coupon {
  id: number;
  code: string;
  type: 'Percent' | 'Flat';
  value: number;
  minOrder: number;
  expiry: string;
  status: 'Active' | 'Inactive';
}
