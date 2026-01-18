import { kv } from '@vercel/kv';

export interface KYCData {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  panNumber: string;
  aadhaarNumber: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  dateOfBirth: string;
  status: 'PENDING' | 'VERIFIED' | 'REJECTED';
  createdAt: number;
  updatedAt: number;
}

export interface UserSettings {
  userId: string;
  notifications: boolean;
  twoFactorEnabled: boolean;
  darkMode: boolean;
  monthlyReminder: boolean;
  spendingAlerts: boolean;
  updatedAt: number;
}

// KYC Operations
export async function saveKYCData(userId: string, kycData: Omit<KYCData, 'userId' | 'createdAt' | 'updatedAt' | 'status'>) {
  const data: KYCData = {
    userId,
    ...kycData,
    status: 'PENDING',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  await kv.set(`kyc:${userId}`, JSON.stringify(data), { ex: 86400 * 30 }); // 30 days
  return data;
}

export async function getKYCData(userId: string): Promise<KYCData | null> {
  const data = await kv.get(`kyc:${userId}`);
  return data ? JSON.parse(data as string) : null;
}

export async function updateKYCStatus(userId: string, status: 'VERIFIED' | 'REJECTED') {
  const kyc = await getKYCData(userId);
  if (!kyc) return null;

  kyc.status = status;
  kyc.updatedAt = Date.now();

  await kv.set(`kyc:${userId}`, JSON.stringify(kyc), { ex: 86400 * 30 });
  return kyc;
}

// Settings Operations
export async function getUserSettings(userId: string): Promise<UserSettings | null> {
  const data = await kv.get(`settings:${userId}`);
  return data ? JSON.parse(data as string) : null;
}

export async function saveUserSettings(userId: string, settings: Omit<UserSettings, 'userId' | 'updatedAt'>) {
  const data: UserSettings = {
    userId,
    ...settings,
    updatedAt: Date.now(),
  };

  await kv.set(`settings:${userId}`, JSON.stringify(data), { ex: 86400 * 365 }); // 1 year
  return data;
}

// Cache user sessions
export async function cacheUserSession(userId: string, sessionData: Record<string, any>) {
  await kv.set(`session:${userId}`, JSON.stringify(sessionData), { ex: 3600 }); // 1 hour
}

export async function getUserSession(userId: string) {
  const data = await kv.get(`session:${userId}`);
  return data ? JSON.parse(data as string) : null;
}

// Cache transactions
export async function cacheUserTransactions(userId: string, transactions: any[]) {
  await kv.set(`transactions:${userId}`, JSON.stringify(transactions), { ex: 300 }); // 5 minutes
}

export async function getCachedTransactions(userId: string) {
  const data = await kv.get(`transactions:${userId}`);
  return data ? JSON.parse(data as string) : null;
}

// Get KYC verification status
export async function isKYCVerified(userId: string): Promise<boolean> {
  const kyc = await getKYCData(userId);
  return kyc?.status === 'VERIFIED';
}
