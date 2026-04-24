# react-admin-dashboard

A full-featured admin dashboard built with Next.js 14 (App Router) and React, designed to manage products, orders, and customers for a multi-tenant e-commerce platform. Consumes the [node-multitenant-ecommerce-api](https://github.com/yourusername/node-multitenant-ecommerce-api).

## Screenshots

> Dashboard overview with live stats and revenue chart  
> Products table with search, pagination, inline actions  
> Orders table with status filter and inline status updates  

*(Deploy to Vercel and add screenshots here)*

## Features

- **JWT Auth with auto-refresh**: Axios interceptor silently refreshes expired access tokens; redirects to login only when refresh token is also expired
- **Route protection**: Next.js middleware guards all dashboard routes server-side before the page renders
- **Server-state management**: React Query for all data fetching — caching, background refetch, optimistic updates on order status changes
- **Paginated tables**: Products and Orders with server-side pagination and filtering
- **Revenue chart**: Recharts bar chart showing 6-month revenue trend
- **Role-aware UI**: Admin-only actions rendered based on JWT payload role

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| UI | React 18 + Tailwind CSS |
| Data Fetching | TanStack React Query v5 |
| HTTP Client | Axios (with interceptors) |
| Charts | Recharts |
| Icons | Lucide React |
| Auth | JWT stored in localStorage + Next.js Middleware |

## Project Structure

```
src/
├── app/
│   ├── layout.js               # Root layout, providers
│   ├── page.js                 # Redirects → /dashboard
│   ├── login/
│   │   └── page.js             # Login form
│   └── (dashboard)/            # Route group with shared Sidebar layout
│       ├── layout.js
│       ├── dashboard/page.js   # Stats cards + revenue chart
│       ├── products/page.js    # Products table
│       └── orders/page.js      # Orders table with status management
├── components/
│   ├── Sidebar.js              # Navigation with active state
│   ├── StatsCard.js            # Metric card component
│   └── RevenueChart.js         # Recharts bar chart
├── lib/
│   ├── api.js                  # Axios instance + JWT interceptor
│   └── auth.js                 # Login, logout, token storage
└── middleware.js               # Next.js route protection
```

## Getting Started

### Prerequisites

- Node.js 18+
- The backend API running (see [node-multitenant-ecommerce-api](https://github.com/yourusername/node-multitenant-ecommerce-api))

### Setup

```bash
# Clone and install
git clone https://github.com/yourusername/react-admin-dashboard
cd react-admin-dashboard
npm install

# Configure environment
cp .env.example .env.local
# Set NEXT_PUBLIC_API_URL and NEXT_PUBLIC_TENANT_SLUG

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll be redirected to `/login`.

### Deploy to Vercel

```bash
npm install -g vercel
vercel
# Set environment variables in the Vercel dashboard
```

## Key Implementation Notes

**Why App Router route groups for the dashboard layout?**  
The `(dashboard)` route group applies the Sidebar layout only to authenticated pages without adding a path segment to the URL. The login page gets its own clean, full-page layout.

**Why Axios interceptors for token refresh?**  
Rather than checking token expiry before every request, interceptors transparently retry the failed request with a new token. The user experience is seamless — no loading flash or forced logout on token expiry.

**Why React Query instead of useState + useEffect?**  
React Query handles caching, background refetching, loading/error states, and cache invalidation after mutations (e.g. invalidating the orders list after a status update) in a fraction of the code a manual fetch approach would require.

## License

MIT
