'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface HoverCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function HoverCard({ children, className, delay = 0 }: HoverCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className={cn(
        'bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 cursor-default',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
