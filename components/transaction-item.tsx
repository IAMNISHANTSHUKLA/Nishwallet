'use client';

import { motion } from 'framer-motion';
import { Transaction } from '@/lib/types';
import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatINR } from '@/lib/currency';

interface TransactionItemProps {
  transaction: Transaction;
  index: number;
}

const CATEGORY_EMOJIS: Record<string, string> = {
  Food: '🍕',
  Transport: '🚗',
  Entertainment: '🎬',
  Shopping: '🛍️',
  Utilities: '⚡',
};

export function TransactionItem({ transaction, index }: TransactionItemProps) {
  const emoji = CATEGORY_EMOJIS[transaction.category] || '💳';
  const isSuccess = transaction.status === 'completed';
  const isPending = transaction.status === 'pending';
  const isFailed = transaction.status === 'failed';

  const statusConfig = {
    completed: { icon: CheckCircle2, color: 'text-green-500', label: 'Completed' },
    pending: { icon: Clock, color: 'text-yellow-500', label: 'Pending' },
    failed: { icon: AlertCircle, color: 'text-red-500', label: 'Failed' },
  };

  const config = statusConfig[transaction.status];
  const StatusIcon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className={cn(
        'flex items-center justify-between p-4 rounded-lg border transition-colors duration-300 hover:bg-muted/50',
        isFailed ? 'border-destructive/20 bg-destructive/5' : 'border-border'
      )}
    >
      <div className="flex items-center gap-3 flex-1">
        <div className="text-2xl">{emoji}</div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground truncate">{transaction.merchant}</p>
          <div className="flex items-center gap-2">
            <p className="text-xs text-muted-foreground">{transaction.category}</p>
            <span className="text-xs text-muted-foreground">•</span>
            <p className="text-xs text-muted-foreground">
              {transaction.timestamp.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 ml-4">
        <div className="text-right">
          <p className={cn('font-bold text-base', isFailed ? 'text-destructive' : 'text-primary')}>
            -{formatINR(transaction.amount)}
          </p>
          <div className={`flex items-center gap-1 ${config.color}`}>
            <StatusIcon className="w-3 h-3" />
            <p className="text-xs font-medium">{config.label}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
