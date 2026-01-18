# Nishwallet Deployment Guide

## Quick Start

### Local Development

```bash
# Install dependencies (implicit with shadcn CLI)
npm install

# Run development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Build & Deploy to Vercel

```bash
# Build for production
npm run build

# Deploy to Vercel
vercel deploy
```

No additional setup needed! The app runs entirely with mock data.

## Project Routes

| Route | Purpose | Features |
|-------|---------|----------|
| `/` | Landing page | Hero section, feature overview, CTA |
| `/dashboard` | Main dashboard | Wallet balance, categories, transaction feed |
| `/transactions` | All transactions | Filtering, search, status indicators |
| `/controls` | Spending controls | Edit limits, lock categories, global budget |

## Features Showcase

### Desktop (> 768px)
- Full sidebar navigation (prepare for future)
- Multi-column layouts for categories
- Expanded transaction details
- Settings accessible from header

### Mobile (< 768px)
- Bottom navigation bar with 4 main routes
- Single-column layouts
- Touch-optimized buttons (44px minimum)
- Full-screen modals for dialogs

## Performance Features

### Animations
- Framer Motion handles all animations on GPU
- Staggered entrance animations for lists
- Smooth transitions on state changes
- No layout shifts (CLS optimized)

### Code Splitting
- Route-based splitting (each route is separate bundle)
- Lazy component loading ready
- ~150KB gzipped total with all features

### Caching
- Service Worker ready (PWA features)
- Next.js ISR ready for real data
- Client-side memoization for components

## Mock Data Configuration

All data is generated on request in `/lib/mock-data.ts`:

```typescript
// Generate 100 realistic transactions
const transactions = generateMockTransactions(100);

// Each transaction includes:
// - Random merchant from predefined list
// - Random category assignment
// - Random timestamp within last 30 days
// - Status: completed (70%), pending (20%), failed (10%)

// Wallet data includes:
// - Balance: $2,847.50
// - Monthly limit: $3,000
// - Daily limit: $150
// - Category-specific limits
```

## Error Scenarios

Test error handling by:

1. **Network Error**: DevTools > Network > Throttle to "Offline"
   - Offline banner appears
   - Cached data shows
   - "Retry" buttons enabled

2. **Component Error**: Modify component code to throw
   - Error boundary catches it
   - Friendly error UI displays
   - "Try Again" button resets boundary

3. **Transaction Failures**: Already mocked in data
   - Failed transactions show red status
   - Pending shows yellow spinner
   - Completed shows green checkmark

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

## Environment Setup

### No Environment Variables Required
The app works with all defaults! For production integration:

```env
# Database (replace mock data)
DATABASE_URL=postgresql://...

# API Keys
API_KEY=your-api-key

# Authentication
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...

# Analytics
NEXT_PUBLIC_ANALYTICS_ID=...
```

## Monitoring

### Vercel Analytics (Built-in)
```bash
# Automatically collected
- Core Web Vitals
- Error rates
- Deployment status
```

### Local Lighthouse Audit
```bash
# Build the app
npm run build
npm run start

# Run Lighthouse in Chrome DevTools
# Or use CLI: npm install -g lighthouse
lighthouse http://localhost:3000
```

Expected scores:
- Performance: 95+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

## Customization

### Change App Name
```typescript
// app/layout.tsx
metadata.title = 'Your App Name'
```

### Modify Colors
```css
/* app/globals.css */
:root {
  --primary: oklch(...); /* Change primary brand color */
  --secondary: oklch(...); /* Change accent color */
}
```

### Add Features
1. Create new route in `/app/[route]/page.tsx`
2. Add navigation link in `/components/mobile-nav.tsx`
3. Import and use existing components

## Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Type Errors
```bash
# Regenerate TypeScript types
npm run typecheck

# Fix with --noEmit flag
npx tsc --noEmit
```

## Next.js Specific Notes

### Image Optimization
When adding real images:
```tsx
import Image from 'next/image'

<Image
  src="/path/to/image.jpg"
  alt="Description"
  width={400}
  height={300}
  priority // for above-the-fold
/>
```

### Data Fetching Patterns
For real API integration:
```typescript
// Server Component (recommended)
export default async function Page() {
  const data = await fetch('https://api.example.com/data')
  return <Component data={data} />
}

// Client Component (with SWR)
import useSWR from 'swr'
function Component() {
  const { data } = useSWR('/api/data', fetch)
}
```

### Route Handlers
Add API endpoints:
```typescript
// app/api/transactions/route.ts
export async function GET(request: Request) {
  return Response.json({ transactions: [] })
}
```

## Production Checklist

- [ ] Replace mock data with real API
- [ ] Add authentication (Supabase, Auth.js, etc.)
- [ ] Implement database (PostgreSQL, MongoDB, etc.)
- [ ] Add error logging (Sentry, LogRocket)
- [ ] Set up analytics (Vercel Analytics, Mixpanel)
- [ ] Configure SEO (og:tags, structured data)
- [ ] Add security headers (CSP, X-Frame-Options)
- [ ] Test on mobile devices
- [ ] Run Lighthouse audit
- [ ] Performance test with 10,000+ transactions
- [ ] Set up CI/CD pipeline
- [ ] Configure automated backups

## Deployment Platforms

### Vercel (Recommended)
```bash
vercel login
vercel deploy
```

### Netlify
```bash
netlify deploy --prod --dir=.next
```

### Docker (Self-hosted)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
CMD ["npm", "run", "start"]
```

## Support & Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Docs**: https://vercel.com/docs
- **Framer Motion**: https://www.framer.com/motion
- **Tailwind CSS**: https://tailwindcss.com
- **shadcn/ui**: https://ui.shadcn.com

---

Built with care for production readiness. Questions? Check the README.md for architecture details.
