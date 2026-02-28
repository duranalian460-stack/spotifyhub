export type KeyStatus = 'UNUSED' | 'BINDING' | 'REUSABLE';

export interface SpotifyKey {
  id: string;
  code: string;
  status: KeyStatus;
  redeemedBy: string | null;
  redeemedAt: string | null;
  stockId: string | null;
  cooldownEndsAt: string | null;
  createdAt: string;
}

export interface StockItem {
  id: string;
  email: string;
  password: string;
  assignedToKeyId: string | null;
  isAvailable: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
  createdAt: string;
}

export type UnbindRequestStatus = 'pending' | 'approved' | 'rejected';

export interface UnbindRequest {
  id: string;
  userId: string;
  keyId: string;
  keyCode: string;
  status: UnbindRequestStatus;
  reason: string;
  createdAt: string;
  resolvedAt: string | null;
}

export interface AuthState {
  currentUser: User | null;
  users: User[];
  login: (email: string, password: string) => { success: boolean; message: string };
  register: (email: string, password: string) => { success: boolean; message: string };
  logout: () => void;
  isAdmin: () => boolean;
}

export interface DataState {
  keys: SpotifyKey[];
  stock: StockItem[];
  unbindRequests: UnbindRequest[];
  redeemKey: (userId: string, keyCode: string) => { success: boolean; message: string; stockEmail?: string; stockPassword?: string };
  generateKeys: (count: number) => string[];
  deleteKey: (keyId: string) => void;
  addStock: (entries: string) => { success: boolean; count: number; message: string };
  deleteStock: (stockId: string) => void;
  requestUnbind: (userId: string, keyId: string, reason: string) => { success: boolean; message: string };
  approveUnbind: (requestId: string) => void;
  rejectUnbind: (requestId: string) => void;
  getUserKeys: (userId: string) => SpotifyKey[];
  getActiveCooldowns: (userId: string) => SpotifyKey[];
  getUserUnbindRequests: (userId: string) => UnbindRequest[];
  getStockForKey: (stockId: string) => StockItem | undefined;
}
