'use client';

import { cn } from '@/lib/utils';

interface AnimatedGradientProps {
  className?: string;
}

export function AnimatedGradient({ className }: AnimatedGradientProps) {
  return (
    <div className={cn('relative', className)}>
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-secondary rounded-full blur-3xl opacity-30 animate-pulse" />
      <div className="absolute inset-0 bg-gradient-to-r from-secondary via-primary to-accent rounded-full blur-3xl opacity-20 animate-pulse animation-delay-2000" />
    </div>
  );
}
