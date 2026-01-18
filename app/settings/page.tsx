'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { SettingsModal } from '@/components/settings-modal';

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="gap-2 mb-4">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
          </Link>

          <h1 className="text-5xl font-black text-secondary">Settings</h1>
          <p className="text-muted-foreground mt-2">Manage your account and preferences</p>
        </motion.div>

        {/* Full Settings Modal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-secondary/5 rounded-2xl p-8 shadow-lg"
        >
          <SettingsModal isOpen={true} />
        </motion.div>
      </div>
    </div>
  );
}
