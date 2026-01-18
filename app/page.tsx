'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Wallet, TrendingUp, Lock, Zap, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HoverCard } from '@/components/aceternity/hover-card';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-accent/5">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-primary/20 bg-background/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-primary/30">
              N
            </div>
            <div>
              <span className="text-2xl font-black bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">Nishwallet</span>
              <p className="text-xs text-muted-foreground">Smart Money for Smart Teens</p>
            </div>
          </div>
          <Link href="/dashboard">
            <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/40 text-white font-semibold">
              Open Dashboard <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-20 md:py-32 relative">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 rounded-3xl blur-3xl opacity-40" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8 mb-16"
        >
          <div className="flex justify-center gap-2 mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="p-2 bg-primary/10 rounded-full"
            >
              <Sparkles className="w-5 h-5 text-primary" />
            </motion.div>
            <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">Now with INR Support!</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Smart Money for Smart Teens
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Master your finances with Nishwallet. Real-time tracking, smart budgets, and parent insights—all in one vibrant app.
          </p>
          <div className="flex gap-4 justify-center pt-6">
            <Link href="/dashboard">
              <Button size="lg" className="gap-2 bg-gradient-to-r from-primary via-accent to-secondary hover:shadow-2xl hover:shadow-primary/50 text-white font-semibold px-8 py-6 text-lg">
                Launch Dashboard <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-primary/30 hover:border-primary px-8 py-6 text-lg font-semibold bg-transparent">
              Explore Features
            </Button>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {[
            {
              icon: Wallet,
              title: 'Real-Time Balance',
              description: 'Track your balance and spending instantly',
            },
            {
              icon: TrendingUp,
              title: 'Smart Analytics',
              description: 'Visualize your spending patterns clearly',
            },
            {
              icon: Lock,
              title: 'Parent Controls',
              description: 'Guardians set and monitor spending limits',
            },
            {
              icon: Zap,
              title: 'Instant Sync',
              description: 'Transactions update in real-time',
            },
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <HoverCard key={feature.title} delay={0.1 * index}>
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-4 rounded-xl mb-4 w-fit">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2 text-lg">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </HoverCard>
            );
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 border-y border-primary/20 py-20 md:py-32 mt-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="grid md:grid-cols-3 gap-8 text-center"
          >
            {[
              { value: '50K+', label: 'Smart Teens Onboard', icon: '👥' },
              { value: '₹250Cr+', label: 'Spending Tracked', icon: '💰' },
              { value: '99.9%', label: 'Platform Uptime', icon: '⚡' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="space-y-2"
              >
                <p className="text-5xl font-black bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{stat.value}</p>
                <p className="text-muted-foreground text-lg font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-r from-primary via-accent to-secondary rounded-3xl p-12 md:p-16 text-center text-white overflow-hidden shadow-2xl shadow-primary/30"
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_1px_1px,white,transparent_1px)] bg-[length:20px_20px]" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Take Control Today</h2>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join thousands of smart teens mastering their money. No credit card needed to get started.
            </p>
            <Link href="/dashboard">
              <Button size="lg" className="gap-2 bg-white hover:bg-white/90 text-primary font-bold px-8 py-6 text-lg shadow-lg">
                Launch Dashboard Now <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-primary/20 bg-gradient-to-b from-background to-accent/5 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center text-muted-foreground text-sm">
            <p className="font-semibold mb-2">© 2024 Nishwallet</p>
            <p className="text-xs">Smart financial education for Indian teens • Powered by Aceternity UI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
