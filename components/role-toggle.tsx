'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ViewRole } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { User, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RoleToggleProps {
  onRoleChange?: (role: ViewRole) => void;
}

export function RoleToggle({ onRoleChange }: RoleToggleProps) {
  const [role, setRole] = useState<ViewRole>('teen');

  const handleRoleChange = (newRole: ViewRole) => {
    setRole(newRole);
    onRoleChange?.(newRole);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-1 bg-secondary/10 p-1 rounded-xl border border-secondary/20"
    >
      {['teen', 'parent'].map((r) => (
        <Button
          key={r}
          variant="ghost"
          onClick={() => handleRoleChange(r as ViewRole)}
          className={cn(
            'gap-2 transition-all duration-300 relative',
            role === r
              ? 'bg-primary text-secondary hover:bg-primary/90'
              : 'hover:bg-secondary/5 text-foreground'
          )}
        >
          {r === 'teen' ? <User className="w-4 h-4" /> : <Users className="w-4 h-4" />}
          {r.charAt(0).toUpperCase() + r.slice(1)}
        </Button>
      ))}
    </motion.div>
  );
}
