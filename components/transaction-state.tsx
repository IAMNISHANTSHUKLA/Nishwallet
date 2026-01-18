'use client';

import { motion } from 'framer-motion';
import { Transaction } from '@/lib/types';
import { formatINR } from '@/lib/currency';
import { AlertCircle, CheckCircle2, Clock, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface TransactionStateProps {
  transaction: Transaction;
  onRetry?: (txnId: string) => void;
}

export function TransactionState({ transaction, onRetry }: TransactionStateProps) {
  const [isRetrying, setIsRetrying] = useState(false);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'SUCCESS':
        return {
          icon: CheckCircle2,
          color: 'text-emerald-600',
          bg: 'bg-emerald-50 dark:bg-emerald-950/30',
          border: 'border-emerald-200 dark:border-emerald-900',
          label: 'Completed',
        };
      case 'PENDING':
        return {
          icon: Clock,
          color: 'text-amber-600',
          bg: 'bg-amber-50 dark:bg-amber-950/30',
          border: 'border-amber-200 dark:border-amber-900',
          label: `Pending since ${transaction.pendingSince}m`,
        };
      case 'FAILED':
        return {
          icon: AlertCircle,
          color: 'text-red-600',
          bg: 'bg-red-50 dark:bg-red-950/30',
          border: 'border-red-200 dark:border-red-900',
          label: 'Failed to process',
        };
      default:
        return {
          icon: Clock,
          color: 'text-gray-600',
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          label: 'Unknown',
        };
    }
  };

  const config = getStatusConfig(transaction.status);
  const Icon = config.icon;

  const handleRetry = async () => {
    setIsRetrying(true);
    if (onRetry) {
      onRetry(transaction.id);
      setTimeout(() => setIsRetrying(false), 1000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className={cn(
        'flex items-center justify-between p-4 rounded-2xl border-2 transition-all duration-300',
        config.bg,
        config.border
      )}
    >
      <div className="flex items-center gap-4 flex-1">
        <motion.div
          animate={transaction.status === 'PENDING' ? { rotate: 360 } : {}}
          transition={transaction.status === 'PENDING' ? { duration: 2, repeat: Infinity, ease: 'linear' } : {}}
          className={cn('p-3 rounded-full bg-white dark:bg-slate-900', config.color)}
        >
          <Icon className="w-5 h-5" />
        </motion.div>

        <div className="flex-1">
          <p className="font-semibold text-foreground">{transaction.merchant}</p>
          <p className="text-xs text-muted-foreground">{config.label}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <motion.div
          initial={{ scale: 1 }}
          animate={transaction.status === 'PENDING' ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-right"
        >
          <p className="font-bold text-lg text-foreground">-{formatINR(transaction.amount)}</p>
          <p className="text-xs text-muted-foreground">{new Date(transaction.timestamp).toLocaleDateString()}</p>
        </motion.div>

        {transaction.status === 'FAILED' && (
          <Button
            size="sm"
            onClick={handleRetry}
            disabled={isRetrying}
            className="gap-1 bg-red-600 hover:bg-red-700 text-white"
          >
            <RotateCw className={cn('w-4 h-4', isRetrying && 'animate-spin')} />
            Retry
          </Button>
        )}
      </div>
    </motion.div>
  );
}
