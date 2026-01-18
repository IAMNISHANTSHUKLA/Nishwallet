'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface ErrorRecoveryProps {
  error?: Error;
  message?: string;
  onRetry?: () => void;
}

export function ErrorRecovery({ error, message, onRetry }: ErrorRecoveryProps) {
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetry = async () => {
    setIsRetrying(true);
    if (onRetry) {
      await onRetry();
      setIsRetrying(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-red-50 dark:bg-red-950/30 border-2 border-red-200 dark:border-red-900 rounded-2xl p-6 space-y-4"
    >
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-full bg-red-100 dark:bg-red-900/50">
          <AlertTriangle className="w-5 h-5 text-red-600" />
        </div>
        <div>
          <p className="font-bold text-foreground">Hmm… that didn't go through.</p>
          <p className="text-sm text-muted-foreground">{message || 'Something went wrong. Try again?'}</p>
        </div>
      </div>

      {error && (
        <p className="text-xs text-muted-foreground bg-red-100/50 dark:bg-red-900/20 p-2 rounded-lg font-mono">
          {error.message}
        </p>
      )}

      {onRetry && (
        <Button
          onClick={handleRetry}
          disabled={isRetrying}
          className="w-full gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold"
        >
          <RotateCw className={`w-4 h-4 ${isRetrying ? 'animate-spin' : ''}`} />
          {isRetrying ? 'Retrying...' : 'Try Again'}
        </Button>
      )}
    </motion.div>
  );
}
