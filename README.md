# Proxy Service - Frontend Test Task

A modern, responsive proxy service configuration interface built with Next.js 13+ and TailwindCSS.

## 🚀 Features

- **Modern Dashboard Design**: Clean, professional interface for proxy service configuration
- **Responsive Layout**: Optimized for both desktop and mobile devices
- **Component-Based Architecture**: Modular, reusable React components
- **TypeScript**: Full type safety throughout the application
- **Semantic HTML**: Proper HTML structure for accessibility and SEO
- **TailwindCSS**: Utility-first CSS framework for rapid styling

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Main dashboard page
│   └── globals.css             # Global styles
├── components/
│   ├── layout/                 # Layout components
│   ├── product/                # Product configuration
│   ├── order/                  # Order summary
│   └── ui/                     # Reusable UI components
├── hooks/                      # Custom React hooks
├── constants/                  # Static data
├── lib/                        # Utilities
├── types/                      # TypeScript types
└── utils/                      # Helper functions
```

## 🛠️ Technologies Used

- **Next.js 16.0.0** - React framework with App Router
- **React 19.2.0** - UI library
- **TypeScript 5** - Type safety
- **TailwindCSS 4** - Utility-first CSS framework
- **ESLint** - Code linting

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd goodface-test
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📱 Responsive Design

The interface is fully responsive and includes:

- **Mobile-first approach**: Optimized for mobile devices
- **Breakpoints**:
  - `lg`: 1024px+ (desktop layout)
  - Below `lg`: Mobile/tablet stacked layout
- **Flexible layouts**: Flexbox for adaptive content
- **Touch-friendly**: Appropriate button sizes and spacing

## 🎨 Design Features

- **Brand Colors**: Custom purple palette with semantic color system
- **Typography**: Space Grotesk font family with proper hierarchy
- **Spacing**: Consistent spacing using TailwindCSS utilities
- **Interactive Elements**: Hover states and transitions
- **Components**: shadcn/ui integration with custom variants

## ♿ Accessibility Features

- **Semantic HTML**: Proper use of `<nav>`, `<main>`, `<section>`, `<aside>`
- **ARIA labels**: Screen reader support for interactive elements
- **Keyboard navigation**: Full keyboard accessibility
- **Color contrast**: WCAG compliant color combinations
- **Focus indicators**: Visible focus states for navigation

## 📊 Key Features

- **Product Configuration**: Dynamic IP quantity selection with bundle discounts
- **Subscription Management**: Flexible billing cycles (1, 3, 12 months)
- **Location Selection**: Multiple datacenter locations
- **Order Summary**: Real-time price calculation and order preview
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Custom UI Components**: Built with shadcn/ui and custom variants

## 🧪 Testing

To run the linter:

```bash
npm run lint
```

## 📝 Development Notes

This project implements a modular architecture with clear separation of concerns:

- **Component Composition**: Small, reusable components organized by feature
- **Custom Hooks**: Business logic extracted (`useProxyConfiguration`, `useDiscountCode`)
- **Type Safety**: Full TypeScript coverage with proper interfaces
- **Utility Functions**: Pure functions for calculations and formatting
- **Icon System**: Centralized icon management with Tabler Icons
- **State Management**: Local state with React hooks, optimized with `useMemo` and `useCallback`

## 🚀 Deployment

The project is ready for deployment on platforms like:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Railway**

## 🏗️ Architecture & Scalability

### 1. Component Organization

**Current Structure:**

```
src/
├── components/
│   ├── layout/          # Layout components (Navigation, etc.)
│   ├── order/           # Order-related components
│   ├── product/         # Product configuration components
│   └── ui/              # Reusable UI primitives (Button, Input, etc.)
├── hooks/               # Custom React hooks
├── constants/           # Static data
├── lib/                 # Utilities and helpers
├── types/               # TypeScript type definitions
└── utils/               # Pure utility functions
```

**Reusability Approach:**

- **Atomic Design**: Components are organized by hierarchy (`ui/` → `product/` → `order/`)
- **Composition over Configuration**: Small, composable components instead of monolithic ones
- **Centralized UI System**: All UI primitives (`Button`, `Input`, `Select`) in `/components/ui/` for consistency
- **Smart vs Dumb Pattern**: Business logic in hooks (`useProxyConfiguration`), pure components in `ui/`
- **Custom Hooks**: Business logic extracted (`useProxyConfiguration`, `useDiscountCode`)

### 2. API Integration Strategy

**For a Large-Scale Project:**

```typescript
// Proposed structure
src/
├── api/
│   ├── client.ts         # Centralized API client with interceptors
│   ├── endpoints/        # Organized by resource
│   │   ├── products.ts
│   │   ├── orders.ts
│   │   └── auth.ts
│   └── types.ts          # API response types
```

**Key Patterns:**

- **Centralized Client**: Single `fetch`/`axios` instance with interceptors for auth, error handling
- **React Query**: For caching, refetching, optimistic updates (would replace `useState` for server data)
- **Zod Validation**: Runtime API response validation
- **Error Boundaries**: Component-level error handling
- **Retry Logic**: Exponential backoff for failed requests
- **Request Cancellation**: AbortController for cleanup

**Example Structure:**

```typescript
// api/client.ts
export const apiClient = createClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  interceptors: [{ request: addAuthToken }, { response: handleErrors }],
});

// api/endpoints/products.ts
export const productsApi = {
  getProducts: () => apiClient.get<Product[]>("/products"),
  getProduct: (id: string) => apiClient.get<Product>(`/products/${id}`),
};
```

### 3. Scaling Strategy

**Pages/Features:**

- **Next.js App Router**: Route-based organization (`app/products/[id]`)
- **Feature Folders**: Co-locate components, hooks, utilities per feature
- **Lazy Loading**: Dynamic imports for heavy components
- **Code Splitting**: Route-based automatic splitting in Next.js

**New Blocks:**

- **Component Library**: Documented Storybook components
- **Design System**: Shared tokens (colors, spacing) in Tailwind config
- **Layout System**: Consistent page templates (`DashboardLayout`, `AuthLayout`)
- **State Management**: Zustand/Redux only when needed (most state stays local)

**Proposed Structure:**

```
src/
├── app/                    # Routes (Next.js 13+)
│   ├── products/
│   ├── orders/
│   └── dashboard/
├── features/                # Feature-based modules
│   ├── auth/
│   ├── products/
│   └── orders/
└── shared/                  # Shared utilities
    ├── components/
    ├── hooks/
    └── utils/
```

### 4. Frontend Risks

**Technical Risks:**

1. **State Synchronization**: Client state vs server data inconsistencies → Use React Query
2. **Performance**: Large lists (1000+ IPs) → Virtual scrolling (react-window)
3. **Bundle Size**: Growing dependencies → Regular audits, tree-shaking, dynamic imports
4. **Type Safety**: API contract changes → Runtime validation with Zod
5. **Memory Leaks**: Event listeners, subscriptions → Proper cleanup in useEffect

**UX Risks:**

1. **Mobile Layout**: Complex interactions on small screens → Progressive enhancement
2. **Loading States**: No feedback during API calls → Skeleton loaders, optimistic UI
3. **Error Messages**: Unclear errors → User-friendly error handling
4. **Accessibility**: Keyboard navigation, screen readers → WCAG compliance

**Mitigation:**

- **Testing**: Unit tests (Vitest), integration tests (Playwright)
- **Monitoring**: Error tracking (Sentry), performance (Web Vitals)
- **Documentation**: Component docs, API contracts
- **Code Reviews**: Maintain quality standards
