'use client';

import { motion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  className?: string;
  delay?: number;
}

export function StatCard({
  icon: Icon,
  label,
  value,
  change,
  changeType = 'neutral',
  className,
  delay = 0,
}: StatCardProps) {
  const changeColors = {
    up: 'text-green-500',
    down: 'text-destructive',
    neutral: 'text-muted-foreground',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.4 }}
      className={cn(
        'bg-gradient-to-br from-card to-card/80 border border-primary/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300',
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="bg-primary/10 p-3 rounded-xl">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        {change && <span className={cn('text-sm font-semibold', changeColors[changeType])}>{change}</span>}
      </div>
      <p className="text-muted-foreground text-sm mb-2">{label}</p>
      <p className="text-2xl font-bold text-foreground">{value}</p>
    </motion.div>
  );
}
