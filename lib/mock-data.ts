import { Transaction, WalletData, SpendingCategory } from './types';

export const SPENDING_CATEGORIES: SpendingCategory[] = [
  { name: 'Food', limit: 3500, spent: 2240, icon: '🍕', color: '#FF6B6B' },
  { name: 'Transport', limit: 2000, spent: 1280, icon: '🚗', color: '#4ECDC4' },
  { name: 'Entertainment', limit: 2500, spent: 1850, icon: '🎬', color: '#FFE66D' },
  { name: 'Shopping', limit: 4500, spent: 2850, icon: '🛍️', color: '#95E1D3' },
  { name: 'Utilities', limit: 1500, spent: 1050, icon: '⚡', color: '#A8E6CF' },
];

export const MOCK_USER_WALLET: WalletData = {
  userId: 'teen_001',
  balance: 24850,
  monthlySpent: 9270,
  monthlyLimit: 25000,
  dailyLimit: 1000,
  categoryLimits: {
    Food: 3500,
    Transport: 2000,
    Entertainment: 2500,
    Shopping: 4500,
    Utilities: 1500,
  },
  disabledCategories: [],
};

const MERCHANTS = [
  'Starbucks Coffee',
  'Nike Store',
  'Amazon',
  'Uber',
  'Zomato',
  'Spotify',
  'Netflix',
  'Subway',
  'H&M',
  'Best Buy',
  'Target',
  'Whole Foods',
  'Lyft',
  'Airbnb',
  'Apple Store',
];

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Utilities'];

export function generateMockTransactions(count: number): Transaction[] {
  const transactions: Transaction[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - Math.floor(Math.random() * 30));
    date.setHours(Math.floor(Math.random() * 24));
    date.setMinutes(Math.floor(Math.random() * 60));

    const statuses: ('SUCCESS' | 'PENDING' | 'FAILED')[] = ['SUCCESS', 'SUCCESS', 'SUCCESS', 'SUCCESS', 'PENDING', 'FAILED'];
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    const tx: Transaction = {
      id: `txn_${i}`,
      amount: Math.random() * 1500 + 100,
      category: CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)],
      merchant: MERCHANTS[Math.floor(Math.random() * MERCHANTS.length)],
      timestamp: date,
      status,
      description: `Transaction ${i + 1}`,
    };

    if (status === 'PENDING') {
      tx.pendingSince = Math.floor(Math.random() * 5) + 1;
    }
    if (status === 'FAILED') {
      tx.retryCount = Math.floor(Math.random() * 3);
    }

    transactions.push(tx);
  }

  return transactions.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

export const MOCK_TRANSACTIONS = generateMockTransactions(100);
