'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, WifiOff } from 'lucide-react';

export function NetworkStatus() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // Set initial state
    setIsOnline(navigator.onLine);

    const handleOnline = () => {
      setIsOnline(true);
      console.log('[NetworkStatus] Coming online');
    };

    const handleOffline = () => {
      setIsOnline(false);
      console.log('[NetworkStatus] Going offline');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 left-0 right-0 z-50 bg-destructive/90 text-destructive-foreground py-3 px-4"
        >
          <div className="max-w-6xl mx-auto flex items-center justify-center gap-2">
            <WifiOff className="w-5 h-5" />
            <p className="text-sm font-medium">No internet connection. Some features may be unavailable.</p>
          </div>
        </motion.div>
      )}
      {isOnline && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-4 right-4 z-40 text-xs text-muted-foreground flex items-center gap-1"
        >
          <Wifi className="w-3 h-3" />
          <span>Online</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
