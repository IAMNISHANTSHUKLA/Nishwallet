'use client';

import { useState, useRef, useCallback } from 'react';
import { CategoryCard } from '@/components/category-card';
import { BalanceCardCRED } from '@/components/balance-card-cred';
import { TransactionState } from '@/components/transaction-state';
import { RoleToggle } from '@/components/role-toggle';
import { OfflineBanner } from '@/components/offline-banner';
import { ErrorRecovery } from '@/components/error-recovery';
import { SettingsModal } from '@/components/settings-modal';
import { MOCK_USER_WALLET, SPENDING_CATEGORIES, generateMockTransactions } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { TrendingDown, Zap } from 'lucide-react';
import { formatINR } from '@/lib/currency';
import { motion } from 'framer-motion';
import { ViewRole } from '@/lib/types';
import { Settings } from 'lucide-react'; // Import the Settings component

export default function DashboardPage() {
  const [transactions, setTransactions] = useState(generateMockTransactions(20));
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [viewRole, setViewRole] = useState<ViewRole>('teen');
  const [lastTransaction, setLastTransaction] = useState<{ amount: number; isDebit: boolean } | undefined>();
  const [hasError, setHasError] = useState(false);
  const observerTarget = useRef<HTMLDivElement>(null);

  const loadMoreTransactions = useCallback(() => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);

    // Simulate network delay
    setTimeout(() => {
      const newTransactions = generateMockTransactions(20);
      setTransactions((prev) => [...prev, ...newTransactions]);
      setIsLoadingMore(false);

      // Stop loading after 5 batches
      if (transactions.length >= 100) {
        setHasMore(false);
      }
    }, 600);
  }, [isLoadingMore, hasMore, transactions.length]);

  // Simple intersection observer for infinite scroll
  const handleScroll = useCallback((e: Event) => {
    const target = e.target as HTMLElement;
    if (target.scrollHeight - target.scrollTop < 1000) {
      loadMoreTransactions();
    }
  }, [loadMoreTransactions]);

  const handleRetryTransaction = (txnId: string) => {
    console.log(`[v0] Retrying transaction: ${txnId}`);
    setLastTransaction({ amount: 250, isDebit: false });
  };

  const handleRoleChange = (role: ViewRole) => {
    setViewRole(role);
    console.log(`[v0] Role changed to: ${role}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <OfflineBanner />

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header with Role Toggle */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <h1 className="text-5xl font-black text-secondary tracking-tight">Good to see you</h1>
            <p className="text-muted-foreground mt-2 text-lg">Alex • {viewRole === 'teen' ? '👤 Teen View' : '👥 Parent View'}</p>
          </div>
          <div className="flex items-center gap-4">
            <RoleToggle onRoleChange={handleRoleChange} />
            <SettingsModal />
          </div>
        </motion.div>

        {/* Error Recovery (if error state) */}
        {hasError && (
          <motion.div className="mb-6">
            <ErrorRecovery
              message="Failed to load your balance. Let's try again."
              onRetry={() => setHasError(false)}
            />
          </motion.div>
        )}

        {/* Wallet Card - CRED Style */}
        <div className="mb-12">
          <BalanceCardCRED wallet={MOCK_USER_WALLET} lastTransaction={lastTransaction} />
        </div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          {[
            { label: 'Daily Limit', value: formatINR(MOCK_USER_WALLET.dailyLimit), detail: '₹600 remaining', icon: Zap },
            { label: 'Spent Today', value: formatINR(400), detail: '60% used', icon: TrendingDown },
            { label: 'Transactions', value: transactions.length, detail: 'This month', icon: TrendingDown },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="bg-white dark:bg-secondary/5 rounded-2xl p-5 border border-secondary/20 hover:border-primary/50 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                  <Icon className="w-4 h-4 text-muted-foreground" />
                </div>
                <p className="text-3xl font-black text-secondary mb-1">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.detail}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Categories Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-black text-foreground">Spending by Category</h2>
              <p className="text-muted-foreground text-sm mt-1">Track your budget across different categories</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SPENDING_CATEGORIES.map((category, index) => (
              <CategoryCard key={category.name} category={category} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Transactions Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-black text-secondary">Recent Activity</h2>
              <p className="text-sm text-muted-foreground mt-1">Your latest transactions</p>
            </div>
            <Button variant="outline" size="sm" className="text-secondary bg-transparent">
              View All
            </Button>
          </div>

          <div
            className="space-y-3 max-h-[700px] overflow-y-auto pr-4"
            onScroll={handleScroll}
            style={{ scrollBehavior: 'smooth' }}
          >
            {transactions.map((transaction, index) => (
              <TransactionState
                key={transaction.id}
                transaction={transaction}
                onRetry={handleRetryTransaction}
              />
            ))}

            {isLoadingMore && (
              <div className="flex justify-center py-4">
                <div className="animate-spin">
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full" />
                </div>
              </div>
            )}

            {!hasMore && (
              <div className="text-center py-4">
                <p className="text-sm text-muted-foreground">No more transactions</p>
              </div>
            )}

            <div ref={observerTarget} className="h-4" />
          </div>
        </motion.div>

        {/* Parent Controls Info (conditional) */}
        {viewRole === 'parent' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-secondary/10 border-2 border-secondary/30 rounded-2xl p-6 mb-8"
          >
            <h3 className="font-bold text-secondary mb-2">Parent Controls</h3>
            <p className="text-sm text-muted-foreground">You're viewing as parent. You can set limits and lock categories.</p>
          </motion.div>
        )}

        {/* CTA Section - CRED Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="bg-gradient-to-br from-secondary via-blue-900 to-slate-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl shadow-secondary/30 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_1px_1px,white,transparent_1px)] bg-[length:20px_20px]" />

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="mb-4"
            >
              <div className="inline-block p-3 bg-primary/20 rounded-full">
                <Zap className="w-6 h-6 text-primary" />
              </div>
            </motion.div>
            <h3 className="text-3xl font-black text-white mb-2">Set Smart Limits</h3>
            <p className="text-lg text-white/80 mb-6 max-w-2xl">
              Take full control of your spending. Set daily and monthly limits per category and get real-time alerts.
            </p>
            <Button size="lg" className="bg-primary hover:bg-yellow-400 text-secondary font-bold px-8 py-6 text-base shadow-lg">
              Configure Now
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
