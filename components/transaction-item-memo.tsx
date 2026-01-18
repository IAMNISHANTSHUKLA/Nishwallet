'use client';

import { memo } from 'react';
import { TransactionItem } from './transaction-item';
import { Transaction } from '@/lib/types';

interface MemoTransactionItemProps {
  transaction: Transaction;
  index: number;
}

export const MemoTransactionItem = memo(
  function MemoTransactionItem({ transaction, index }: MemoTransactionItemProps) {
    return <TransactionItem transaction={transaction} index={index} />;
  },
  (prevProps, nextProps) => {
    // Custom comparison for better memoization
    return (
      prevProps.transaction.id === nextProps.transaction.id &&
      prevProps.transaction.status === nextProps.transaction.status &&
      prevProps.index === nextProps.index
    );
  }
);
