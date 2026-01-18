'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { AnimatedBalance } from './animated-balance';
import { WalletData } from '@/lib/types';
import { formatINR } from '@/lib/currency';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';

interface BalanceCardProps {
  wallet: WalletData;
  lastTransaction?: {
    amount: number;
    isDebit: boolean;
  };
}

export function BalanceCardCRED({ wallet, lastTransaction }: BalanceCardProps) {
  const spendPercentage = (wallet.monthlySpent / wallet.monthlyLimit) * 100;
  const remainingBudget = wallet.monthlyLimit - wallet.monthlySpent;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="relative overflow-hidden rounded-3xl shadow-2xl shadow-secondary/20"
    >
      <Card className="relative bg-gradient-to-br from-secondary to-blue-950 text-white p-8 border-0">
        {/* Grid background effect */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,white,transparent_1px)] bg-[length:20px_20px]" />

        <div className="relative z-10 space-y-8">
          {/* Top section */}
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-semibold text-white/70 uppercase tracking-wide mb-2">
                Available Balance
              </p>
              <AnimatedBalance
                balance={wallet.balance}
                lastChange={lastTransaction?.amount}
                isIncrease={!lastTransaction?.isDebit}
              />
            </div>
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-secondary font-black text-lg"
            >
              N
            </motion.div>
          </div>

          {/* Budget progress */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <ArrowDownLeft className="w-4 h-4 text-red-400" />
                <span className="text-white/70">Monthly Spending</span>
              </div>
              <span className="font-bold text-primary">
                {formatINR(wallet.monthlySpent)} / {formatINR(wallet.monthlyLimit)}
              </span>
            </div>

            <div className="relative h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-yellow-300 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(spendPercentage, 100)}%` }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"
                style={{
                  animation: 'shimmer 2s infinite',
                  backgroundSize: '200% 100%',
                }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm font-semibold text-emerald-300"
            >
              {formatINR(remainingBudget)} remaining • {(100 - spendPercentage).toFixed(0)}% left
            </motion.p>
          </div>

          {/* Daily limit */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <p className="text-xs text-white/60 mb-1">Daily Limit</p>
              <p className="font-bold text-lg text-primary">{formatINR(wallet.dailyLimit)}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
              <p className="text-xs text-white/60 mb-1">This Month</p>
              <p className="font-bold text-lg text-white">{Math.round(spendPercentage)}%</p>
            </div>
          </div>
        </div>
      </Card>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </motion.div>
  );
}
