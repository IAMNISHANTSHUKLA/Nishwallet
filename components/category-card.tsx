'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { SpendingCategory } from '@/lib/types';
import { formatINR } from '@/lib/currency';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  category: SpendingCategory;
  index: number;
}

export function CategoryCard({ category, index }: CategoryCardProps) {
  const percentage = (category.spent / category.limit) * 100;
  const isOverBudget = category.spent > category.limit;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Card className={cn(
        'relative overflow-hidden p-5 border-2 transition-all duration-300 hover:shadow-xl hover:shadow-primary/20',
        isOverBudget ? 'border-destructive/50 bg-destructive/5' : 'border-primary/20 hover:border-primary/50 bg-gradient-to-br from-card to-card/80'
      )}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              'text-3xl p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20',
              isOverBudget && 'from-destructive/20 to-destructive/10'
            )}>
              {category.icon}
            </div>
            <div>
              <h3 className="font-bold text-foreground text-lg">{category.name}</h3>
              <p className="text-xs text-muted-foreground">{percentage.toFixed(0)}% used</p>
            </div>
          </div>
          <div className={cn(
            'text-lg font-black',
            isOverBudget ? 'text-destructive' : 'text-primary'
          )}>
            {formatINR(category.spent)}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center text-xs text-muted-foreground font-semibold">
            <span>Budget: {formatINR(category.limit)}</span>
            <span className="bg-primary/10 text-primary px-2 py-1 rounded-full">{percentage.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-muted/50 rounded-full h-3 overflow-hidden backdrop-blur-sm">
            <motion.div
              className={cn(
                'h-full rounded-full shadow-md',
                percentage > 100 ? 'bg-gradient-to-r from-destructive to-destructive/80' : percentage > 80 ? 'bg-gradient-to-r from-orange-500 to-orange-400' : 'bg-gradient-to-r from-accent to-secondary'
              )}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(percentage, 100)}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
          {isOverBudget && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-destructive font-bold bg-destructive/10 px-3 py-1 rounded-lg"
            >
              Over budget by {formatINR(category.spent - category.limit)}
            </motion.p>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
