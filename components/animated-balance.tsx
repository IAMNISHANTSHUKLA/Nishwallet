'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { formatINR } from '@/lib/currency';

interface AnimatedBalanceProps {
  balance: number;
  lastChange?: number;
  isIncrease?: boolean;
}

export function AnimatedBalance({
  balance,
  lastChange,
  isIncrease = false,
}: AnimatedBalanceProps) {
  const [displayBalance, setDisplayBalance] = useState(balance);
  const animationRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (animationRef.current) clearTimeout(animationRef.current);

    const startBalance = displayBalance;
    const difference = balance - startBalance;
    const steps = 30;
    let currentStep = 0;

    const animate = () => {
      currentStep++;
      const progress = currentStep / steps;
      const easeProgress = progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;
      const newBalance = startBalance + difference * easeProgress;

      setDisplayBalance(Math.floor(newBalance * 100) / 100);

      if (currentStep < steps) {
        animationRef.current = setTimeout(animate, 16);
      }
    };

    if (difference !== 0) {
      animate();
    }

    return () => {
      if (animationRef.current) clearTimeout(animationRef.current);
    };
  }, [balance, displayBalance]);

  return (
    <div className="space-y-2">
      <motion.div
        initial={{ scale: 1 }}
        animate={lastChange ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 0.5 }}
        className="text-6xl font-black text-secondary tracking-tight"
      >
        {formatINR(displayBalance)}
      </motion.div>
      {lastChange && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className={`text-sm font-semibold ${isIncrease ? 'text-green-600' : 'text-red-600'}`}
        >
          {isIncrease ? '+' : '-'}{formatINR(lastChange)}
        </motion.div>
      )}
    </div>
  );
}
