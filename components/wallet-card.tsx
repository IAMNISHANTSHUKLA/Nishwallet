'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { formatINR } from '@/lib/currency';

interface WalletCardProps {
  balance: number;
  monthlySpent: number;
  monthlyLimit: number;
}

export function WalletCard({ balance, monthlySpent, monthlyLimit }: WalletCardProps) {
  const remainingBudget = monthlyLimit - monthlySpent;
  const spendPercentage = (monthlySpent / monthlyLimit) * 100;

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-primary via-accent to-secondary text-white p-8 shadow-2xl shadow-primary/30">
      <div className="absolute top-0 right-0 w-60 h-60 bg-white/10 rounded-full -mr-30 -mt-30 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full -ml-20 -mb-20 blur-3xl" />

      <div className="relative z-10 space-y-8">
        <div>
          <p className="text-white/70 text-sm font-semibold uppercase tracking-wide mb-2">Your Balance</p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="text-6xl font-black tracking-tight"
          >
            {formatINR(balance)}
          </motion.div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="text-white/70 font-medium">Monthly Spending</span>
            <span className="font-bold bg-white/20 px-3 py-1 rounded-full">{formatINR(monthlySpent)} / {formatINR(monthlyLimit)}</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden backdrop-blur-sm">
            <motion.div
              className="h-full bg-gradient-to-r from-white to-white/80 rounded-full shadow-lg"
              initial={{ width: 0 }}
              animate={{ width: `${spendPercentage}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
          <p className="text-sm text-white/70 font-medium">
            {formatINR(remainingBudget)} remaining this month
          </p>
        </div>
      </div>
    </Card>
  );
}
