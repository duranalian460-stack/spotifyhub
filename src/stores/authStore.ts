import { create } from 'zustand';
import type { AuthState, User } from '@/types';
import { APP_CONFIG } from '@/constants/config';
import { defaultUsers } from '@/constants/mockData';
import { generateId } from '@/lib/utils';

function loadUsers(): User[] {
  const saved = localStorage.getItem(APP_CONFIG.storageKeys.users);
  if (saved) return JSON.parse(saved);
  localStorage.setItem(APP_CONFIG.storageKeys.users, JSON.stringify(defaultUsers));
  return defaultUsers;
}

function loadCurrentUser(): User | null {
  const saved = localStorage.getItem(APP_CONFIG.storageKeys.currentUser);
  return saved ? JSON.parse(saved) : null;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  currentUser: loadCurrentUser(),
  users: loadUsers(),

  login: (email, password) => {
    const users = get().users;
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) return { success: false, message: 'Invalid email or password.' };
    localStorage.setItem(APP_CONFIG.storageKeys.currentUser, JSON.stringify(user));
    set({ currentUser: user });
    return { success: true, message: 'Login successful.' };
  },

  register: (email, password) => {
    const users = get().users;
    if (users.find((u) => u.email === email)) {
      return { success: false, message: 'An account with this email already exists.' };
    }
    const newUser: User = {
      id: generateId('user'),
      email,
      password,
      role: 'user',
      createdAt: new Date().toISOString(),
    };
    const updated = [...users, newUser];
    localStorage.setItem(APP_CONFIG.storageKeys.users, JSON.stringify(updated));
    localStorage.setItem(APP_CONFIG.storageKeys.currentUser, JSON.stringify(newUser));
    set({ users: updated, currentUser: newUser });
    return { success: true, message: 'Account created successfully.' };
  },

  logout: () => {
    localStorage.removeItem(APP_CONFIG.storageKeys.currentUser);
    set({ currentUser: null });
  },

  isAdmin: () => get().currentUser?.role === 'admin',
}));
