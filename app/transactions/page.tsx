'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { TransactionItem } from '@/components/transaction-item';
import { generateMockTransactions } from '@/lib/mock-data';
import { ArrowLeft, Search, Filter } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import Loading from './loading';

const CATEGORIES = ['All', 'Food', 'Transport', 'Entertainment', 'Shopping', 'Utilities'];
const STATUSES = ['All', 'Completed', 'Pending', 'Failed'];

export default function TransactionsPage() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') || 'All');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('query') || '');
  const transactions = useMemo(() => generateMockTransactions(200), []);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((txn) => {
      const categoryMatch = selectedCategory === 'All' || txn.category === selectedCategory;
      const statusMatch = selectedStatus === 'All' || txn.status === selectedStatus.toLowerCase();
      const searchMatch =
        searchQuery === '' ||
        txn.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
        txn.category.toLowerCase().includes(searchQuery.toLowerCase());

      return categoryMatch && statusMatch && searchMatch;
    });
  }, [transactions, selectedCategory, selectedStatus, searchQuery]);

  const stats = useMemo(() => {
    const completed = filteredTransactions.filter((t) => t.status === 'completed');
    const pending = filteredTransactions.filter((t) => t.status === 'pending');
    const failed = filteredTransactions.filter((t) => t.status === 'failed');

    return {
      totalTransactions: filteredTransactions.length,
      totalSpent: completed.reduce((sum, t) => sum + t.amount, 0),
      pendingCount: pending.length,
      failedCount: failed.length,
    };
  }, [filteredTransactions]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-8"
        >
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">All Transactions</h1>
            <p className="text-muted-foreground mt-1">View and filter your transaction history</p>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <Card className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Total Transactions</p>
            <p className="text-2xl font-bold text-foreground">{stats.totalTransactions}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Total Spent</p>
            <p className="text-2xl font-bold text-foreground">${stats.totalSpent.toFixed(0)}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Pending</p>
            <p className="text-2xl font-bold text-yellow-500">{stats.pendingCount}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Failed</p>
            <p className="text-2xl font-bold text-destructive">{stats.failedCount}</p>
          </Card>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-6"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search merchants, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="space-y-4 mb-8"
        >
          {/* Category Filter */}
          <div>
            <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-2">
              <Filter className="w-4 h-4" />
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-2">
              <Filter className="w-4 h-4" />
              Status
            </label>
            <div className="flex flex-wrap gap-2">
              {STATUSES.map((status) => (
                <Button
                  key={status}
                  variant={selectedStatus === status ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedStatus(status)}
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Transactions List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="space-y-3"
        >
          {filteredTransactions.length > 0 ? (
            <>
              {filteredTransactions.map((transaction, index) => (
                <TransactionItem key={transaction.id} transaction={transaction} index={index} />
              ))}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No transactions found matching your filters</p>
              <Button
                variant="link"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedStatus('All');
                  setSearchQuery('');
                }}
                className="mt-2"
              >
                Clear filters
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

// loading.tsx
export default function Loading() {
  return null;
}
