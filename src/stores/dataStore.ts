import { create } from 'zustand';
import type { DataState, SpotifyKey, StockItem, UnbindRequest } from '@/types';
import { APP_CONFIG } from '@/constants/config';
import { defaultKeys, defaultStock, defaultUnbindRequests } from '@/constants/mockData';
import { generateId, generateKeyCode } from '@/lib/utils';

function loadData<T>(key: string, fallback: T): T {
  const saved = localStorage.getItem(key);
  if (saved) return JSON.parse(saved);
  localStorage.setItem(key, JSON.stringify(fallback));
  return fallback;
}

function persist<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data));
}

export const useDataStore = create<DataState>((set, get) => ({
  keys: loadData<SpotifyKey[]>(APP_CONFIG.storageKeys.keys, defaultKeys),
  stock: loadData<StockItem[]>(APP_CONFIG.storageKeys.stock, defaultStock),
  unbindRequests: loadData<UnbindRequest[]>(APP_CONFIG.storageKeys.unbindRequests, defaultUnbindRequests),

  redeemKey: (userId, keyCode) => {
    const { keys, stock } = get();
    const keyIndex = keys.findIndex((k) => k.code === keyCode.trim().toUpperCase());
    if (keyIndex === -1) return { success: false, message: 'Key not found. Check the code and try again.' };

    const key = keys[keyIndex];
    if (key.status === 'BINDING') return { success: false, message: 'This key is already bound to an account.' };
    if (key.status === 'REUSABLE' && key.redeemedBy !== userId) {
      return { success: false, message: 'This key belongs to another user.' };
    }
    if (key.status === 'UNUSED' || key.status === 'REUSABLE') {
      const availableStock = stock.find((s) => s.isAvailable);
      if (!availableStock) return { success: false, message: 'No stock available. Please try again later.' };

      const now = new Date();
      const cooldownEnd = new Date(now.getTime() + APP_CONFIG.cooldownDays * 86400000);

      const updatedKey: SpotifyKey = {
        ...key,
        status: 'BINDING',
        redeemedBy: userId,
        redeemedAt: now.toISOString(),
        stockId: availableStock.id,
        cooldownEndsAt: cooldownEnd.toISOString(),
      };

      const updatedStock: StockItem = {
        ...availableStock,
        assignedToKeyId: key.id,
        isAvailable: false,
      };

      const newKeys = [...keys];
      newKeys[keyIndex] = updatedKey;
      const newStock = stock.map((s) => (s.id === updatedStock.id ? updatedStock : s));

      persist(APP_CONFIG.storageKeys.keys, newKeys);
      persist(APP_CONFIG.storageKeys.stock, newStock);
      set({ keys: newKeys, stock: newStock });

      return {
        success: true,
        message: 'Key redeemed successfully!',
        stockEmail: updatedStock.email,
        stockPassword: updatedStock.password,
      };
    }
    return { success: false, message: 'Invalid key status.' };
  },

  generateKeys: (count) => {
    const { keys } = get();
    const newKeys: SpotifyKey[] = [];
    for (let i = 0; i < count; i++) {
      newKeys.push({
        id: generateId('key'),
        code: generateKeyCode(),
        status: 'UNUSED',
        redeemedBy: null,
        redeemedAt: null,
        stockId: null,
        cooldownEndsAt: null,
        createdAt: new Date().toISOString(),
      });
    }
    const updated = [...keys, ...newKeys];
    persist(APP_CONFIG.storageKeys.keys, updated);
    set({ keys: updated });
    return newKeys.map((k) => k.code);
  },

  deleteKey: (keyId) => {
    const { keys, stock } = get();
    const key = keys.find((k) => k.id === keyId);
    const updated = keys.filter((k) => k.id !== keyId);
    let updatedStock = stock;
    if (key?.stockId) {
      updatedStock = stock.map((s) =>
        s.id === key.stockId ? { ...s, assignedToKeyId: null, isAvailable: true } : s
      );
      persist(APP_CONFIG.storageKeys.stock, updatedStock);
    }
    persist(APP_CONFIG.storageKeys.keys, updated);
    set({ keys: updated, stock: updatedStock });
  },

  addStock: (entries) => {
    const { stock } = get();
    const lines = entries.split('\n').map((l) => l.trim()).filter(Boolean);
    const newItems: StockItem[] = [];

    for (const line of lines) {
      const parts = line.split(':');
      if (parts.length < 2) continue;
      const email = parts[0].trim();
      const password = parts.slice(1).join(':').trim();
      if (!email || !password) continue;
      newItems.push({
        id: generateId('stk'),
        email,
        password,
        assignedToKeyId: null,
        isAvailable: true,
        createdAt: new Date().toISOString(),
      });
    }

    if (newItems.length === 0) return { success: false, count: 0, message: 'No valid entries found. Use email:password format.' };

    const updated = [...stock, ...newItems];
    persist(APP_CONFIG.storageKeys.stock, updated);
    set({ stock: updated });
    return { success: true, count: newItems.length, message: `Added ${newItems.length} stock item(s).` };
  },

  deleteStock: (stockId) => {
    const { stock } = get();
    const updated = stock.filter((s) => s.id !== stockId);
    persist(APP_CONFIG.storageKeys.stock, updated);
    set({ stock: updated });
  },

  requestUnbind: (userId, keyId, reason) => {
    const { keys, unbindRequests } = get();
    const key = keys.find((k) => k.id === keyId);
    if (!key) return { success: false, message: 'Key not found.' };
    if (key.status !== 'BINDING') return { success: false, message: 'Only bound keys can be unbound.' };
    if (key.redeemedBy !== userId) return { success: false, message: 'This key does not belong to you.' };

    const existing = unbindRequests.find((r) => r.keyId === keyId && r.status === 'pending');
    if (existing) return { success: false, message: 'An unbind request for this key is already pending.' };

    const request: UnbindRequest = {
      id: generateId('ubr'),
      userId,
      keyId,
      keyCode: key.code,
      status: 'pending',
      reason,
      createdAt: new Date().toISOString(),
      resolvedAt: null,
    };

    const updated = [...unbindRequests, request];
    persist(APP_CONFIG.storageKeys.unbindRequests, updated);
    set({ unbindRequests: updated });
    return { success: true, message: 'Unbind request submitted successfully.' };
  },

  approveUnbind: (requestId) => {
    const { keys, stock, unbindRequests } = get();
    const request = unbindRequests.find((r) => r.id === requestId);
    if (!request) return;

    const key = keys.find((k) => k.id === request.keyId);
    if (!key) return;

    const updatedKeys = keys.map((k) =>
      k.id === request.keyId
        ? { ...k, status: 'REUSABLE' as const, stockId: null, cooldownEndsAt: null, redeemedAt: null }
        : k
    );

    const updatedStock = stock.map((s) =>
      s.id === key.stockId ? { ...s, assignedToKeyId: null, isAvailable: true } : s
    );

    const updatedRequests = unbindRequests.map((r) =>
      r.id === requestId ? { ...r, status: 'approved' as const, resolvedAt: new Date().toISOString() } : r
    );

    persist(APP_CONFIG.storageKeys.keys, updatedKeys);
    persist(APP_CONFIG.storageKeys.stock, updatedStock);
    persist(APP_CONFIG.storageKeys.unbindRequests, updatedRequests);
    set({ keys: updatedKeys, stock: updatedStock, unbindRequests: updatedRequests });
  },

  rejectUnbind: (requestId) => {
    const { unbindRequests } = get();
    const updated = unbindRequests.map((r) =>
      r.id === requestId ? { ...r, status: 'rejected' as const, resolvedAt: new Date().toISOString() } : r
    );
    persist(APP_CONFIG.storageKeys.unbindRequests, updated);
    set({ unbindRequests: updated });
  },

  getUserKeys: (userId) => get().keys.filter((k) => k.redeemedBy === userId),

  getActiveCooldowns: (userId) =>
    get().keys.filter(
      (k) => k.redeemedBy === userId && k.status === 'BINDING' && k.cooldownEndsAt && new Date(k.cooldownEndsAt) > new Date()
    ),

  getUserUnbindRequests: (userId) => get().unbindRequests.filter((r) => r.userId === userId),

  getStockForKey: (stockId) => get().stock.find((s) => s.id === stockId),
}));
