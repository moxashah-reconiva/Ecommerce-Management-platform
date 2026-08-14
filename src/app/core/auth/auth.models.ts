export type UserRole = 'admin';

export const ADMIN_DISPLAY_NAME = 'John Deo';
export const ADMIN_DISPLAY_ROLE = 'Admin';

export interface UserRecord {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

export interface AdminProfile {
  name: string;
  phone: string;
  location: string;
  status: 'Active' | 'Inactive';
}
