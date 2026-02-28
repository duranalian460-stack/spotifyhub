import type { SpotifyKey, StockItem, User, UnbindRequest } from '@/types';

const now = new Date();
const daysAgo = (d: number) => new Date(now.getTime() - d * 86400000).toISOString();
const daysFromNow = (d: number) => new Date(now.getTime() + d * 86400000).toISOString();

export const defaultUsers: User[] = [
  { id: 'admin-001', email: 'admin@spotifyhub.com', password: 'admin123', role: 'admin', createdAt: daysAgo(90) },
  { id: 'user-001', email: 'john@example.com', password: 'pass123', role: 'user', createdAt: daysAgo(60) },
  { id: 'user-002', email: 'sarah@example.com', password: 'pass123', role: 'user', createdAt: daysAgo(45) },
  { id: 'user-003', email: 'mike@example.com', password: 'pass123', role: 'user', createdAt: daysAgo(30) },
  { id: 'user-004', email: 'emma@example.com', password: 'pass123', role: 'user', createdAt: daysAgo(15) },
];

export const defaultStock: StockItem[] = [
  { id: 'stk-001', email: 'spot_acc1@mail.com', password: 'Sp0t1fy#2024a', assignedToKeyId: 'key-002', isAvailable: false, createdAt: daysAgo(80) },
  { id: 'stk-002', email: 'spot_acc2@mail.com', password: 'Pr3m1um$Beats', assignedToKeyId: 'key-005', isAvailable: false, createdAt: daysAgo(78) },
  { id: 'stk-003', email: 'spot_acc3@mail.com', password: 'Mus1c!Flow99', assignedToKeyId: 'key-008', isAvailable: false, createdAt: daysAgo(75) },
  { id: 'stk-004', email: 'spot_acc4@mail.com', password: 'B4ssD0rp#21', assignedToKeyId: null, isAvailable: true, createdAt: daysAgo(70) },
  { id: 'stk-005', email: 'spot_acc5@mail.com', password: 'Mel0dy@Wave', assignedToKeyId: null, isAvailable: true, createdAt: daysAgo(65) },
  { id: 'stk-006', email: 'spot_acc6@mail.com', password: 'Rhy7hm#King', assignedToKeyId: 'key-010', isAvailable: false, createdAt: daysAgo(60) },
  { id: 'stk-007', email: 'spot_acc7@mail.com', password: 'S0und!Tr4ck', assignedToKeyId: null, isAvailable: true, createdAt: daysAgo(55) },
  { id: 'stk-008', email: 'spot_acc8@mail.com', password: 'Pl4yl1st$Go', assignedToKeyId: null, isAvailable: true, createdAt: daysAgo(50) },
  { id: 'stk-009', email: 'spot_acc9@mail.com', password: 'Tr3bl3#Cl3f', assignedToKeyId: null, isAvailable: true, createdAt: daysAgo(45) },
  { id: 'stk-010', email: 'spot_acc10@mail.com', password: 'V1nyl@Sp1n', assignedToKeyId: null, isAvailable: true, createdAt: daysAgo(40) },
  { id: 'stk-011', email: 'spot_acc11@mail.com', password: 'B34t$M4ker', assignedToKeyId: null, isAvailable: true, createdAt: daysAgo(35) },
  { id: 'stk-012', email: 'spot_acc12@mail.com', password: 'Amp!L0ud22', assignedToKeyId: null, isAvailable: true, createdAt: daysAgo(30) },
  { id: 'stk-013', email: 'spot_acc13@mail.com', password: 'Dub$tep#99', assignedToKeyId: null, isAvailable: true, createdAt: daysAgo(25) },
  { id: 'stk-014', email: 'spot_acc14@mail.com', password: 'Ch0rd!Pr0g', assignedToKeyId: null, isAvailable: true, createdAt: daysAgo(20) },
  { id: 'stk-015', email: 'spot_acc15@mail.com', password: 'S4mpl3@B4nk', assignedToKeyId: null, isAvailable: true, createdAt: daysAgo(10) },
];

export const defaultKeys: SpotifyKey[] = [
  { id: 'key-001', code: 'SH-A4F2-K9D1-M3X7', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(85) },
  { id: 'key-002', code: 'SH-B7G5-L2E8-N6Y0', status: 'BINDING', redeemedBy: 'user-001', redeemedAt: daysAgo(10), stockId: 'stk-001', cooldownEndsAt: daysFromNow(20), createdAt: daysAgo(85) },
  { id: 'key-003', code: 'SH-C1H8-M5F3-P9Z4', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(80) },
  { id: 'key-004', code: 'SH-D3J6-N8G1-Q2W7', status: 'REUSABLE', redeemedBy: 'user-002', redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(80) },
  { id: 'key-005', code: 'SH-E6K9-P1H4-R5X0', status: 'BINDING', redeemedBy: 'user-002', redeemedAt: daysAgo(5), stockId: 'stk-002', cooldownEndsAt: daysFromNow(25), createdAt: daysAgo(75) },
  { id: 'key-006', code: 'SH-F9L2-Q4J7-S8Y3', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(70) },
  { id: 'key-007', code: 'SH-G2M5-R7K0-T1Z6', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(70) },
  { id: 'key-008', code: 'SH-H5N8-S0L3-U4W9', status: 'BINDING', redeemedBy: 'user-003', redeemedAt: daysAgo(15), stockId: 'stk-003', cooldownEndsAt: daysFromNow(15), createdAt: daysAgo(65) },
  { id: 'key-009', code: 'SH-J8P1-T3M6-V7X2', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(60) },
  { id: 'key-010', code: 'SH-K1Q4-U6N9-W0Y5', status: 'BINDING', redeemedBy: 'user-001', redeemedAt: daysAgo(2), stockId: 'stk-006', cooldownEndsAt: daysFromNow(28), createdAt: daysAgo(55) },
  { id: 'key-011', code: 'SH-L4R7-V9P2-X3Z8', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(50) },
  { id: 'key-012', code: 'SH-M7S0-W2Q5-Y6A1', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(45) },
  { id: 'key-013', code: 'SH-N0T3-X5R8-Z9B4', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(40) },
  { id: 'key-014', code: 'SH-P3U6-Y8S1-A2C7', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(35) },
  { id: 'key-015', code: 'SH-Q6V9-Z1T4-B5D0', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(30) },
  { id: 'key-016', code: 'SH-R9W2-A4U7-C8E3', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(25) },
  { id: 'key-017', code: 'SH-S2X5-B7V0-D1F6', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(20) },
  { id: 'key-018', code: 'SH-T5Y8-C0W3-E4G9', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(15) },
  { id: 'key-019', code: 'SH-U8Z1-D3X6-F7H2', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(10) },
  { id: 'key-020', code: 'SH-V1A4-E6Y9-G0J5', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(5) },
  { id: 'key-021', code: 'SH-W4B7-F9Z2-H3K8', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(3) },
  { id: 'key-022', code: 'SH-X7C0-G2A5-J6L1', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(2) },
  { id: 'key-023', code: 'SH-Y0D3-H5B8-K9M4', status: 'REUSABLE', redeemedBy: 'user-004', redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(1) },
  { id: 'key-024', code: 'SH-Z3E6-J8C1-L2N7', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(1) },
  { id: 'key-025', code: 'SH-A6F9-K1D4-M5P0', status: 'UNUSED', redeemedBy: null, redeemedAt: null, stockId: null, cooldownEndsAt: null, createdAt: daysAgo(0) },
];

export const defaultUnbindRequests: UnbindRequest[] = [
  { id: 'ubr-001', userId: 'user-002', keyId: 'key-004', keyCode: 'SH-D3J6-N8G1-Q2W7', status: 'approved', reason: 'Account no longer needed, switching to family plan.', createdAt: daysAgo(20), resolvedAt: daysAgo(18) },
  { id: 'ubr-002', userId: 'user-004', keyId: 'key-023', keyCode: 'SH-Y0D3-H5B8-K9M4', status: 'approved', reason: 'Want to reassign to different device.', createdAt: daysAgo(8), resolvedAt: daysAgo(6) },
  { id: 'ubr-003', userId: 'user-001', keyId: 'key-010', keyCode: 'SH-K1Q4-U6N9-W0Y5', status: 'pending', reason: 'Need to transfer subscription to a new email.', createdAt: daysAgo(1), resolvedAt: null },
  { id: 'ubr-004', userId: 'user-003', keyId: 'key-008', keyCode: 'SH-H5N8-S0L3-U4W9', status: 'pending', reason: 'Account credentials not working properly.', createdAt: daysAgo(1), resolvedAt: null },
  { id: 'ubr-005', userId: 'user-002', keyId: 'key-005', keyCode: 'SH-E6K9-P1H4-R5X0', status: 'rejected', reason: 'Changed my mind about the subscription.', createdAt: daysAgo(3), resolvedAt: daysAgo(2) },
];
