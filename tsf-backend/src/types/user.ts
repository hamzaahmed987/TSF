export type UserRole = 'donor' | 'volunteer' | 'staff' | 'admin';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
}

export interface PublicUser {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  createdAt: string;
}
