'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SPENDING_CATEGORIES } from '@/lib/mock-data';
import { motion } from 'framer-motion';
import { ArrowLeft, Lock, Unlock, Edit2, Save, X } from 'lucide-react';
import Link from 'next/link';

export default function ControlsPage() {
  const [limits, setLimits] = useState(
    Object.fromEntries(SPENDING_CATEGORIES.map((cat) => [cat.name, cat.limit]))
  );
  const [disabledCategories, setDisabledCategories] = useState<string[]>([]);
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const toggleCategory = (category: string) => {
    setDisabledCategories((prev) => {
      if (prev.includes(category)) {
        return prev.filter((c) => c !== category);
      }
      return [...prev, category];
    });
  };

  const startEditing = (category: string, value: number) => {
    setEditingCategory(category);
    setEditValue(value.toString());
  };

  const saveEdit = (category: string) => {
    const newValue = parseFloat(editValue);
    if (!isNaN(newValue) && newValue > 0) {
      setLimits((prev) => ({ ...prev, [category]: newValue }));
      setEditingCategory(null);
    }
  };

  const dailyBudget = 150;
  const totalMonthlyLimit = Object.values(limits).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Spending Controls</h1>
              <p className="text-muted-foreground mt-1">Manage your limits and restrictions</p>
            </div>
          </div>
        </motion.div>

        {/* Global Limits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="space-y-4 mb-8"
        >
          <h2 className="text-xl font-semibold text-foreground">Global Limits</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="p-6">
              <label className="block text-sm font-medium text-muted-foreground mb-2">Daily Budget</label>
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <p className="text-3xl font-bold text-primary">${dailyBudget}</p>
                </div>
                <Button variant="outline" size="sm">
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <label className="block text-sm font-medium text-muted-foreground mb-2">Monthly Budget</label>
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <p className="text-3xl font-bold text-secondary">${totalMonthlyLimit.toFixed(0)}</p>
                </div>
                <Button variant="outline" size="sm">
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Category Limits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="space-y-4"
        >
          <h2 className="text-xl font-semibold text-foreground">Category Limits</h2>
          <div className="space-y-3">
            {SPENDING_CATEGORIES.map((category, index) => {
              const isDisabled = disabledCategories.includes(category.name);
              const isEditing = editingCategory === category.name;
              const currentLimit = limits[category.name];

              return (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.05, duration: 0.4 }}
                >
                  <Card className={`p-4 ${isDisabled ? 'opacity-60 bg-muted/30' : ''}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="text-2xl">{category.icon}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground">{category.name}</h3>
                          {isEditing ? (
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-sm text-muted-foreground">$</span>
                              <input
                                type="number"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                className="w-20 px-2 py-1 text-sm border border-border rounded bg-card text-foreground"
                                autoFocus
                              />
                              <span className="text-sm text-muted-foreground">/month</span>
                            </div>
                          ) : (
                            <p className="text-sm text-muted-foreground">${currentLimit.toFixed(0)} monthly limit</p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {isEditing ? (
                          <>
                            <Button
                              size="sm"
                              variant="default"
                              onClick={() => saveEdit(category.name)}
                              className="gap-1"
                            >
                              <Save className="w-4 h-4" />
                              Save
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setEditingCategory(null)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => startEditing(category.name, currentLimit)}
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                        )}

                        <Button
                          size="sm"
                          variant={isDisabled ? 'default' : 'ghost'}
                          onClick={() => toggleCategory(category.name)}
                          className={isDisabled ? 'bg-destructive/90 hover:bg-destructive' : ''}
                        >
                          {isDisabled ? (
                            <>
                              <Lock className="w-4 h-4" />
                            </>
                          ) : (
                            <>
                              <Unlock className="w-4 h-4" />
                            </>
                          )}
                        </Button>
                      </div>
                    </div>

                    {isDisabled && (
                      <p className="text-xs text-destructive mt-2 flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        This category is locked
                      </p>
                    )}
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex gap-4 mt-8 pt-8 border-t border-border"
        >
          <Link href="/dashboard" className="flex-1">
            <Button variant="outline" className="w-full bg-transparent">
              Cancel
            </Button>
          </Link>
          <Button className="flex-1">Save All Changes</Button>
        </motion.div>
      </div>
    </div>
  );
}
