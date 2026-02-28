export const APP_CONFIG = {
  name: 'SpotifyHub',
  tagline: 'Key Management System',
  cooldownDays: 30,
  keyPrefix: 'SH',
  defaultAdmin: {
    email: 'admin@spotifyhub.com',
    password: 'admin123',
  },
  storageKeys: {
    users: 'spotifyhub_users',
    currentUser: 'spotifyhub_current_user',
    keys: 'spotifyhub_keys',
    stock: 'spotifyhub_stock',
    unbindRequests: 'spotifyhub_unbind_requests',
  },
} as const;
