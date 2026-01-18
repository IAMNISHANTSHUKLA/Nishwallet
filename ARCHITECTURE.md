# Nishwallet Architecture Guide

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Nishwallet App                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Layout (Providers & Navigation)            │  │
│  │  - ToastProvider (notifications)                     │  │
│  │  - NetworkStatus (connectivity)                      │  │
│  │  - MobileNav (bottom navigation)                     │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ▼                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Page Router (Next.js App)                  │  │
│  │  ┌─────────────────────────────────────────────┐    │  │
│  │  │ / (Landing)  │ /dashboard  │ /transactions │    │  │
│  │  │              │             │ /controls     │    │  │
│  │  └─────────────────────────────────────────────┘    │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ▼                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Component Layer                            │  │
│  │  - WalletCard (balance display)                      │  │
│  │  - CategoryCard (category breakdown)                 │  │
│  │  - TransactionItem (transaction row)                 │  │
│  │  - ErrorBoundary (error handling)                    │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ▼                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Data & State Layer                         │  │
│  │  - Mock Data (lib/mock-data.ts)                      │  │
│  │  - Types (lib/types.ts)                              │  │
│  │  - React Context (useToast, useToaster)              │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

### Landing Page (`/`)
```
Page
├── Navigation
│   ├── Logo + "Nishwallet" text
│   └── CTA Button → /dashboard
├── Hero Section
│   ├── Main headline
│   ├── Subheading
│   └── CTA buttons
├── Feature Cards (4x)
│   ├── Icon (Lucide)
│   ├── Title
│   └── Description
├── Stats Section
│   ├── 50K+ Active Teens
│   ├── $2.5B Tracked Spending
│   └── 99.9% Uptime
├── CTA Section
│   ├── Headline
│   ├── Description
│   └── Primary Button
└── Footer
    └── Copyright text
```

### Dashboard Page (`/dashboard`)
```
Page
├── Header
│   ├── Title "Nishwallet"
│   ├── Greeting "Welcome back"
│   └── Settings icon
├── WalletCard
│   ├── Balance ($2,847.50)
│   ├── Monthly spending progress bar
│   └── Remaining budget
├── Quick Stats (3x)
│   ├── Daily Limit
│   ├── Spent Today
│   └── Total Transactions
├── Spending by Category Section
│   ├── Title
│   └── CategoryCard Grid (2-3 columns)
│       ├── Icon + Category name
│       ├── Spent / Limit
│       ├── Progress bar
│       └── Over-budget indicator
├── Recent Transactions Section
│   ├── Title + View All link
│   └── TransactionItem List (Infinite scroll)
│       ├── Merchant info
│       ├── Amount
│       └── Status badge
└── CTA Section
    ├── Icon
    ├── Title
    ├── Description
    └── "Manage Limits" button
```

### Transactions Page (`/transactions`)
```
Page
├── Header
│   ├── Back button
│   ├── Title "All Transactions"
│   └── Subtitle
├── Stats Cards (4x)
│   ├── Total Transactions
│   ├── Total Spent
│   ├── Pending count
│   └── Failed count
├── Search Bar
│   ├── Search icon
│   └── Input field
├── Filter Section
│   ├── Category Filter
│   │   └── Buttons (All, Food, Transport, ...)
│   └── Status Filter
│       └── Buttons (All, Completed, Pending, Failed)
└── Transactions List
    ├── TransactionItem (1 per transaction)
    │   ├── Category emoji
    │   ├── Merchant name
    │   ├── Category + timestamp
    │   ├── Amount
    │   └── Status icon + label
    └── No results message (if filtered)
```

### Spending Controls Page (`/controls`)
```
Page
├── Header
│   ├── Back button
│   ├── Title "Spending Controls"
│   └── Subtitle
├── Global Limits Section
│   ├── Daily Budget Card
│   │   ├── Label "Daily Budget"
│   │   ├── Amount display ($150)
│   │   └── Edit button
│   └── Monthly Budget Card
│       ├── Label "Monthly Budget"
│       ├── Amount display ($3,000)
│       └── Edit button
├── Category Limits Section
│   └── Category Card Grid (1 column)
│       ├── Category info (icon + name)
│       ├── Current limit
│       ├── Edit button
│       ├── Lock/Unlock toggle
│       └── Status badge (if locked)
└── Action Buttons
    ├── Cancel button
    └── Save All Changes button
```

## Data Flow Diagram

### Getting Wallet Data
```
Dashboard Page
    ↓
MOCK_USER_WALLET (from lib/mock-data.ts)
    ↓
WalletCard Component
    ↓
    ├── Display: $2,847.50
    ├── Progress: $1,333 / $3,000 (44%)
    └── Remaining: $1,667
```

### Getting Transactions
```
Dashboard / Transactions Page
    ↓
generateMockTransactions(count)
    ↓
    ├── Generate 100-200 mock transactions
    ├── Each with: merchant, amount, timestamp, status
    └── Sort by timestamp (newest first)
    ↓
TransactionItem Component (with MemoTransactionItem wrapper)
    ↓
    ├── Extract category emoji
    ├── Determine status color/icon
    └── Format timestamp
```

### Spending by Category
```
Dashboard Page
    ↓
SPENDING_CATEGORIES (from lib/mock-data.ts)
    ↓
CategoryCard Component (for each category)
    ↓
    ├── Calculate percentage: spent / limit
    ├── Determine color (green, yellow, red)
    └── Render progress bar
```

## State Management

### Global State (React Context)

**ToastContext**
```
Provider (app/layout.tsx)
    ↓
useToast() hook
    ↓
    toast(message, type, duration)
    ├── success()
    ├── error()
    └── info()
```

**NetworkStatus (Hooks)**
```
useEffect on mount
    ↓
    ├── navigator.onLine initial state
    ├── window.addEventListener('online')
    └── window.addEventListener('offline')
    ↓
Update local state
```

### Local State (Component)

**Dashboard Page**
```
const [transactions, setTransactions] = useState([])
const [isLoadingMore, setIsLoadingMore] = useState(false)
const [hasMore, setHasMore] = useState(true)
    ↓
Infinite scroll handler
    ↓
setTransactions(prev => [...prev, newTransactions])
```

**Spending Controls Page**
```
const [limits, setLimits] = useState({ Food: 500, ... })
const [disabledCategories, setDisabledCategories] = useState([])
const [editingCategory, setEditingCategory] = useState(null)
    ↓
Edit handlers
    ↓
Update state, trigger re-render
```

**Transactions Page**
```
const [selectedCategory, setSelectedCategory] = useState('All')
const [selectedStatus, setSelectedStatus] = useState('All')
const [searchQuery, setSearchQuery] = useState('')
    ↓
useMemo for filtering
    ↓
filteredTransactions = transactions.filter(...)
```

## Performance Optimization Strategy

### 1. Component Memoization
```typescript
// High-cost component (renders frequently)
export const MemoTransactionItem = memo(
  TransactionItem,
  (prevProps, nextProps) => {
    // Custom comparison: only re-render if id/status changes
    return (
      prevProps.transaction.id === nextProps.transaction.id &&
      prevProps.transaction.status === nextProps.transaction.status
    );
  }
);
```

### 2. useMemo for Derived State
```typescript
// In Transactions page
const filteredTransactions = useMemo(() => {
  return transactions.filter((txn) => {
    // Filter logic only runs if dependencies change
    return filterConditions;
  });
}, [transactions, selectedCategory, selectedStatus, searchQuery]);
```

### 3. Animations Off Main Thread
```typescript
// Framer Motion handles all animations on GPU
<motion.div
  animate={{ width: `${percentage}%` }}
  transition={{ duration: 0.8, ease: 'easeOut' }}
/>
```

### 4. Virtual Scrolling Ready
```typescript
// useVirtualList hook calculates visible range
const { visibleItems, offsetY, totalHeight } = useVirtualList({
  itemHeight: 60,
  containerHeight: 600,
  items: transactions,
});

// Only render visible items + overscan
{visibleItems.map(({ item, index }) => (
  <TransactionItem key={item.id} transaction={item} index={index} />
))}
```

## Error Handling Flow

```
Component throws error
    ↓
ErrorBoundary catches (componentDidCatch)
    ↓
    ├── Log error to console
    ├── Update state: hasError = true
    └── Render fallback UI
    ↓
User clicks "Try Again"
    ↓
retry() called
    ↓
    ├── setHasError(false)
    └── Component re-renders
    ↓
    ├── If no error: show component
    └── If error: show error again
```

## Network Status Flow

```
App mounts
    ↓
NetworkStatus component useEffect
    ↓
    ├── navigator.onLine → set initial state
    ├── addEventListener('online') → setIsOnline(true)
    └── addEventListener('offline') → setIsOnline(false)
    ↓
Conditional rendering
    ↓
    ├── If online → show "Online" indicator
    ├── If offline → show "No internet" banner
    └── Banner auto-hides when back online
```

## Toast Notification Flow

```
User action (success, error, etc.)
    ↓
useToast() hook
    ↓
toast(message, type, duration)
    ↓
    ├── Generate unique ID
    ├── Create toast object
    └── Add to toasts array
    ↓
ToastComponent renders
    ↓
    ├── Motion animation: enter
    ├── Display message + icon
    └── Auto-dismiss after duration
    ↓
removeToast(id)
    ↓
Motion animation: exit
```

## Mobile Navigation Flow

```
MobileNav component
    ↓
usePathname() hook
    ↓
Compare current pathname to links
    ↓
For each link:
    ├── If pathname matches → highlight (primary color)
    └── If not → muted color
    ↓
User clicks link
    ↓
    ├── Motion animation: tap scale
    ├── Navigate to new page
    └── Update pathname
    ↓
Component re-renders
    ↓
New active link highlighted
```

## Type Safety

### Key Interfaces
```typescript
interface User {
  id: string
  name: string
  role: 'teen' | 'parent'
}

interface WalletData {
  userId: string
  balance: number
  monthlySpent: number
  monthlyLimit: number
  categoryLimits: Record<string, number>
}

interface Transaction {
  id: string
  amount: number
  category: string
  merchant: string
  timestamp: Date
  status: 'completed' | 'pending' | 'failed'
}

interface SpendingCategory {
  name: string
  limit: number
  spent: number
  icon: string
  color: string
}
```

## Build & Deployment

### Development
```
npm run dev
    ↓
Next.js dev server on port 3000
    ↓
Hot module replacement (HMR)
    ↓
Changes reflect instantly in browser
```

### Production Build
```
npm run build
    ↓
    ├── Next.js compilation
    ├── Code splitting by route
    ├── Asset optimization
    └── Generate .next folder
    ↓
npm run start
    ↓
Next.js production server
```

### Vercel Deployment
```
vercel deploy
    ↓
    ├── Git commit detected
    ├── Build on Vercel infrastructure
    ├── Run npm run build
    ├── Deploy to CDN
    └── Create live URL
```

## Scaling Considerations

### For 10,000+ Transactions
1. **Virtual Scrolling**: Use `useVirtualList` hook
2. **Pagination API**: Load 50 at a time from backend
3. **Caching**: Use React Query / SWR
4. **Indexing**: Add database indexes on timestamp, merchant

### For 100,000+ Users
1. **Database**: PostgreSQL with connection pooling
2. **Caching Layer**: Redis for hot data
3. **CDN**: Vercel Edge Network for static assets
4. **Monitoring**: Sentry for error tracking

### Real-time Features
1. **WebSockets**: Socket.io for live transaction updates
2. **Polling**: SWR with revalidate interval
3. **Server-Sent Events**: For one-way updates

---

This architecture ensures Nishwallet is production-ready, scalable, and maintainable!
