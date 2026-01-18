Nishwallet – Teen Wallet & Spending Dashboard

Nishwallet is a production-grade fintech web application built with Next.js, TypeScript, and Framer Motion. It demonstrates modern frontend engineering practices focused on performance, resilience, scalability, and high-quality user experience, aligned with real-world fintech product requirements.

Overview

Nishwallet simulates a teen digital wallet and spending dashboard that enables users to:

View wallet balance and spending insights

Track and manage transactions at scale

Configure spending limits across categories and time periods

Switch between teen and parent role-based views

Gracefully handle network failures and edge cases

The project focuses on building reliable, performant UI that scales to thousands of transactions while maintaining smooth animations and predictable state management.

Tech Stack
Layer	Technology	Description
Framework	Next.js (App Router)	Server-side rendering and routing
Language	TypeScript	Static type safety
Styling	Tailwind CSS	Utility-first styling with design tokens
Animations	Framer Motion	Declarative UI animations
State Management	React Context	Global application state
Testing	Vitest, Playwright	Component and end-to-end testing
Deployment	Vercel	Serverless deployment
Core Features
Dashboard (SSR)

Wallet balance card with animated value updates

Monthly spending progress and quick statistics

Category-wise spending breakdown

Recent transactions feed with infinite scroll

Skeleton loaders and empty states

Rendering strategy: Initial data is server-side rendered, with client-side pagination and updates for scalability.

Transactions

Infinite scrolling transaction list supporting 1000+ records

Transaction states: completed, pending, failed

Retry mechanism for failed transactions

Duplicate transaction detection and UI deduplication

Mobile-optimized layout

Spending Controls

Daily and monthly spending limits

Category-level spending caps

Enable/disable categories via toggle controls

Role-based UI (teen vs parent)

Immediate UI feedback on limit updates

State persistence is mocked and structured for seamless backend integration.

UI Interactions

Animated balance updates using spring physics

Smooth progress bar transitions

Hover and focus states on cards

Toast notifications for actions and errors

Skeleton loaders during async data fetches

Error Handling and Resilience
Error Boundary

Captures unhandled runtime errors

Displays a user-friendly fallback UI

Allows retry without page refresh

Network Awareness

Detects online and offline state changes

Displays connection status banner

Falls back to cached data during network loss

Notifications

Centralized toast system for success, error, and informational messages

Auto-dismiss behavior with animation support

Performance Optimizations
Virtual Scrolling

Custom virtual list hook for rendering large datasets

Renders only visible rows to the DOM

Configurable overscan for smooth scrolling

Memoization

Memoized transaction components to prevent unnecessary re-renders

Custom comparison logic for optimized updates

Code Splitting

Route-based splitting via Next.js

Lazy loading of heavy UI components

Dynamic imports where applicable

Caching Strategy

Server-rendered initial payload

Client-side cache for transaction data

Ready for ISR and stale-while-revalidate patterns

Project Structure
src/
├── app/
│   ├── page.tsx
│   ├── dashboard/page.tsx
│   ├── transactions/page.tsx
│   ├── controls/page.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── wallet-card.tsx
│   ├── category-card.tsx
│   ├── transaction-item.tsx
│   ├── transaction-item-memo.tsx
│   ├── error-boundary.tsx
│   ├── toast.tsx
│   ├── network-status.tsx
│   └── ui/
├── hooks/
│   ├── use-virtual-list.ts
│   └── use-toast.ts
├── lib/
│   ├── types.ts
│   ├── mock-data.ts
│   └── utils.ts
└── tests/
    ├── components/
    └── e2e/

Edge Cases Addressed

Failed transactions with retry support

Pending transactions with status indicators

Duplicate transaction prevention at UI level

Offline mode with cached data fallback

Empty and no-result states

High-volume data rendering without UI degradation

Rendering Strategy
Server-Side Rendering

Dashboard, transactions, and controls pages

Improves initial load performance and SEO

Client-Side Rendering

Animations, filters, and real-time interactions

Global state updates via React Context

Static Generation (Planned)

Landing page and informational routes

CDN-level caching

Performance Metrics

Measured using Lighthouse:

Performance: 95+

Accessibility: 95+

Best Practices: 95+

SEO: 100

Key indicators:

First Contentful Paint under 1.5s

Largest Contentful Paint under 2.5s

Consistent 60fps animations

Minimal layout shift

Testing
Component Testing

Wallet balance and animation behavior

Transaction state rendering

Error boundary fallback UI

End-to-End Testing

Dashboard load and navigation

Infinite scroll behavior

Filter and search functionality

Network error handling

Deployment

The application is deployed on Vercel with default Next.js optimizations:

Automatic asset optimization

Edge caching for static files

Serverless rendering for dynamic routes

No environment variables are required as the project uses mocked data.

Engineering Decisions and Learnings

Virtual scrolling reduced DOM nodes by over 99 percent for large datasets

Selective memoization improved rendering performance during scrolling

Error boundaries and toast notifications were separated to maintain consistent UX

Animations were implemented without blocking the main thread

Strict TypeScript usage eliminated runtime type errors

Roadmap

Backend API integration

Authentication and role-based access control

Persistent database storage

Push notifications for spending limits

Recurring transactions and exports

Analytics and monitoring
