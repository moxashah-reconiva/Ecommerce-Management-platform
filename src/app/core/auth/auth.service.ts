import { Injectable, computed, signal } from '@angular/core';
import usersData from '../../data/mock/users.json';
import { ADMIN_DISPLAY_NAME, AdminProfile, AuthUser, UserRecord } from './auth.models';

const SESSION_KEY = 'tash_current_user';
const REMEMBER_KEY = 'tash_remember_email';
const PROFILE_KEY = 'tash_admin_profile';

function toUserList(data: unknown): UserRecord[] {
  if (Array.isArray(data)) {
    return data as UserRecord[];
  }

  if (data && typeof data === 'object' && 'default' in data) {
    const nested = (data as { default: unknown }).default;
    if (Array.isArray(nested)) {
      return nested as UserRecord[];
    }
  }

  return [];
}

const USERS = toUserList(usersData);

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly currentUser = signal<AuthUser | null>(this.readSession());
  private readonly profileState = signal<AdminProfile>(this.readProfile());

  readonly user = this.currentUser.asReadonly();
  readonly profile = this.profileState.asReadonly();
  readonly authenticated = computed(() => this.isLoggedIn());

  login(email: string, password: string, rememberMe = false): boolean {
    const normalizedEmail = email.trim().toLowerCase();
    const match = USERS.find(
      (user) => user.email.toLowerCase() === normalizedEmail && user.password === password,
    );

    if (!match) {
      return false;
    }

    const extra = this.readProfile();
    const session: AuthUser = {
      id: match.id,
      name: extra.name || match.name,
      email: match.email,
      role: match.role,
    };

    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    this.currentUser.set(session);

    if (rememberMe) {
      localStorage.setItem(REMEMBER_KEY, match.email);
    } else {
      localStorage.removeItem(REMEMBER_KEY);
    }

    return true;
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
    this.currentUser.set(null);
  }

  isLoggedIn(): boolean {
    const session = this.currentUser() ?? this.readSession();
    if (session && this.currentUser() === null) {
      this.currentUser.set(session);
    }
    return session !== null;
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUser() ?? this.readSession();
  }

  getUserRole(): AuthUser['role'] | null {
    return this.getCurrentUser()?.role ?? null;
  }

  getRememberedEmail(): string | null {
    return localStorage.getItem(REMEMBER_KEY);
  }

  updateProfile(patch: Partial<AdminProfile>): void {
    const next: AdminProfile = { ...this.profileState(), ...patch };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
    this.profileState.set(next);

    const user = this.currentUser();
    if (user && patch.name && patch.name !== user.name) {
      const session = { ...user, name: patch.name };
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      this.currentUser.set(session);
    }
  }

  toggleStatus(): AdminProfile['status'] {
    const status = this.profileState().status === 'Active' ? 'Inactive' : 'Active';
    this.updateProfile({ status });
    return status;
  }

  emailExists(email: string): boolean {
    const normalizedEmail = email.trim().toLowerCase();
    return USERS.some((user) => user.email.toLowerCase() === normalizedEmail);
  }

  resetProfile(): void {
    localStorage.removeItem(PROFILE_KEY);
    this.profileState.set(this.defaultProfile());
  }

  private defaultProfile(): AdminProfile {
    return {
      name: ADMIN_DISPLAY_NAME,
      phone: '+91 98765 00000',
      location: 'Ahmedabad, India',
      status: 'Active',
    };
  }

  private readProfile(): AdminProfile {
    const fallback = this.defaultProfile();
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) {
      return fallback;
    }
    try {
      return { ...fallback, ...(JSON.parse(raw) as Partial<AdminProfile>) };
    } catch {
      return fallback;
    }
  }

  private readSession(): AuthUser | null {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) {
      return null;
    }

    try {
      const parsed = JSON.parse(raw) as AuthUser;
      if (!parsed?.id || !parsed.email || !parsed.role) {
        localStorage.removeItem(SESSION_KEY);
        return null;
      }
      return parsed;
    } catch {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
  }
}
