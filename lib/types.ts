export type UserRole = 'teen' | 'parent';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface WalletData {
  userId: string;
  balance: number;
  monthlySpent: number;
  monthlyLimit: number;
  dailyLimit: number;
  categoryLimits: Record<string, number>;
  disabledCategories: string[];
}

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  merchant: string;
  timestamp: Date;
  status: 'SUCCESS' | 'PENDING' | 'FAILED';
  description?: string;
  pendingSince?: number;
  retryCount?: number;
}

export interface SpendingCategory {
  name: string;
  limit: number;
  spent: number;
  icon: string;
  color: string;
}

export type ViewRole = 'teen' | 'parent';
