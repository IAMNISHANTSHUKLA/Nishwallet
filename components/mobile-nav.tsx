'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Wallet, Send, Settings, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export function MobileNav() {
  const pathname = usePathname();

  const links = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/dashboard', icon: Wallet, label: 'Dashboard' },
    { href: '/transactions', icon: Send, label: 'Transactions' },
    { href: '/controls', icon: Settings, label: 'Controls' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-border bg-card">
      <nav className="flex justify-around">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href || (link.href === '/dashboard' && pathname.startsWith('/dashboard'));

          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex-1"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  'w-full flex flex-col items-center justify-center py-3 px-2 transition-colors duration-200',
                  isActive
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Icon className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">{link.label}</span>
              </motion.button>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
