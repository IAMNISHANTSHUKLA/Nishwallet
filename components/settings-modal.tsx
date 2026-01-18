'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Settings, Shield, Bell, Moon, Lock, LogOut, ChevronRight } from 'lucide-react';
import { EKYCForm } from '@/components/ekyc-form';
import { cn } from '@/lib/utils';

interface SettingsModalProps {
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function SettingsModal({ isOpen, onOpenChange }: SettingsModalProps) {
  const [open, setOpen] = useState(isOpen ?? false);
  const [activeTab, setActiveTab] = useState<'account' | 'security' | 'notifications' | 'ekyc'>('account');
  const [showEKYC, setShowEKYC] = useState(false);
  const [notifications, setNotifications] = useState({
    spendingAlerts: true,
    monthlyReminder: true,
    transactionUpdates: true,
  });
  const [settings, setSettings] = useState({
    darkMode: false,
    twoFactorEnabled: false,
  });

  const handleOpen = (newOpen: boolean) => {
    setOpen(newOpen);
    onOpenChange?.(newOpen);
  };

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleEKYCSubmit = async (data: any) => {
    console.log('[v0] e-KYC submission:', data);
    try {
      const response = await fetch('/api/kyc/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('KYC submission failed');

      setShowEKYC(false);
      setActiveTab('account');
    } catch (error) {
      console.error('[v0] KYC error:', error);
    }
  };

  const settingsTabs = [
    { id: 'account', label: 'Account', icon: Shield },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'ekyc', label: 'e-KYC', icon: Shield },
  ];

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogTrigger asChild>
        <Button size="lg" variant="outline" className="gap-2 bg-transparent">
          <Settings className="w-5 h-5" />
          Settings
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black text-secondary">Settings</DialogTitle>
        </DialogHeader>

        <div className="flex gap-6 flex-1 overflow-hidden">
          {/* Sidebar Tabs */}
          <div className="w-48 border-r border-border">
            <div className="space-y-2">
              {settingsTabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => {
                    setActiveTab(id as any);
                    setShowEKYC(id === 'ekyc');
                  }}
                  className={cn(
                    'w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors text-left',
                    activeTab === id
                      ? 'bg-primary/20 text-primary font-semibold'
                      : 'text-foreground hover:bg-muted'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {label}
                  </div>
                  {activeTab === id && <ChevronRight className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto pr-4">
            <AnimatePresence mode="wait">
              {/* Account Tab */}
              {activeTab === 'account' && !showEKYC && (
                <motion.div
                  key="account"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-secondary mb-4">Account Information</h3>

                    <div className="space-y-4">
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">User ID</p>
                        <p className="font-semibold text-foreground">teen_001</p>
                      </div>

                      <div className="p-4 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Email</p>
                        <p className="font-semibold text-foreground">alex@nishwallet.com</p>
                      </div>

                      <div className="p-4 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Phone</p>
                        <p className="font-semibold text-foreground">+91 98765 43210</p>
                      </div>

                      <div className="p-4 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Account Created</p>
                        <p className="font-semibold text-foreground">January 15, 2024</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && !showEKYC && (
                <motion.div
                  key="security"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-secondary mb-4">Security Settings</h3>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-semibold text-foreground">Two-Factor Authentication</p>
                          <p className="text-sm text-muted-foreground">Add extra security to your account</p>
                        </div>
                        <button
                          onClick={() => setSettings(prev => ({ ...prev, twoFactorEnabled: !prev.twoFactorEnabled }))}
                          className={cn(
                            'w-12 h-6 rounded-full transition-colors',
                            settings.twoFactorEnabled ? 'bg-primary' : 'bg-muted'
                          )}
                        >
                          <motion.div
                            className="w-5 h-5 bg-white rounded-full m-0.5"
                            animate={{ x: settings.twoFactorEnabled ? 24 : 0 }}
                          />
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-semibold text-foreground">Change Password</p>
                          <p className="text-sm text-muted-foreground">Update your account password</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-semibold text-foreground">Active Sessions</p>
                          <p className="text-sm text-muted-foreground">Manage your login sessions</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && !showEKYC && (
                <motion.div
                  key="notifications"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-secondary mb-4">Notification Preferences</h3>

                    <div className="space-y-4">
                      {Object.entries(notifications).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                          <div>
                            <p className="font-semibold text-foreground capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {key === 'spendingAlerts' && 'Get alerts when spending limits are reached'}
                              {key === 'monthlyReminder' && 'Monthly spending summary email'}
                              {key === 'transactionUpdates' && 'Real-time transaction notifications'}
                            </p>
                          </div>
                          <button
                            onClick={() => toggleNotification(key as keyof typeof notifications)}
                            className={cn(
                              'w-12 h-6 rounded-full transition-colors',
                              value ? 'bg-primary' : 'bg-muted'
                            )}
                          >
                            <motion.div
                              className="w-5 h-5 bg-white rounded-full m-0.5"
                              animate={{ x: value ? 24 : 0 }}
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* e-KYC Tab or Form */}
              {activeTab === 'ekyc' && (
                <motion.div
                  key="ekyc"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  {!showEKYC ? (
                    <div>
                      <h3 className="text-lg font-bold text-secondary mb-4">e-KYC Verification</h3>

                      <div className="bg-yellow-50 dark:bg-yellow-950/20 border-2 border-primary rounded-lg p-6 mb-6">
                        <div className="flex gap-3">
                          <Shield className="w-6 h-6 text-primary flex-shrink-0" />
                          <div>
                            <p className="font-semibold text-secondary">Complete your KYC Verification</p>
                            <p className="text-sm text-muted-foreground mt-1">
                              Verify your identity to unlock higher spending limits and unlock premium features.
                            </p>
                          </div>
                        </div>
                      </div>

                      <Button
                        onClick={() => setShowEKYC(true)}
                        className="w-full bg-primary hover:bg-yellow-500 text-secondary font-bold py-6"
                      >
                        Start KYC Verification
                      </Button>

                      <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                        <p className="text-sm text-muted-foreground mb-3">What you need:</p>
                        <ul className="text-sm space-y-2 text-muted-foreground">
                          <li>✓ PAN Card</li>
                          <li>✓ Aadhaar Number</li>
                          <li>✓ Valid Address Proof</li>
                          <li>✓ Photo ID</li>
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <EKYCForm
                      onSubmit={handleEKYCSubmit}
                      onSuccess={() => {
                        setShowEKYC(false);
                      }}
                    />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border pt-4 mt-4">
          <Button variant="outline" className="w-full gap-2 text-destructive hover:text-destructive bg-transparent">
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
