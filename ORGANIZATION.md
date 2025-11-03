# Code Organization Summary

## Project Structure

```
my-app-project/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── blog/              # Blog pages
│   ├── contexts/          # React contexts (theme)
│   ├── dashboard/         # Dashboard pages
│   ├── lib/               # App-specific utilities
│   │   ├── data.ts        # Data fetching functions
│   │   ├── definitions.ts # Type definitions
│   │   ├── utils.ts       # Utility functions
│   │   └── posts.ts       # Post-related functions
│   ├── ui/                # UI components
│   │   ├── dashboard/    # Dashboard components
│   │   ├── invoices/      # Invoice components
│   │   ├── customers/    # Customer components
│   │   └── like-button.tsx # Like button component
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── lib/                   # Shared server utilities
│   ├── actions.ts        # Server actions
│   ├── database.ts       # Database utilities
│   └── database.sql      # SQL schema
├── scripts/               # Build/utility scripts
│   ├── git-hooks.js      # Git hooks setup
│   └── readme-monitor.js # README auto-update
├── public/                # Static assets
│   ├── customers/        # Customer avatars
│   └── *.png             # Images
└── my-app/               # Separate project (consider removing if unused)
```

## File Organization Rules

### Components (`app/ui/`)
- All reusable UI components go here
- Grouped by feature (dashboard, invoices, customers)
- Use TypeScript (.tsx) for components

### Utilities
- **`lib/`** (root): Server-side utilities (database, server actions)
- **`app/lib/`**: App-specific utilities (data fetching, client-side utils)

### Pages (`app/`)
- Use Next.js App Router structure
- Each route has its own folder with `page.tsx`

### API Routes (`app/api/`)
- RESTful API endpoints
- Each endpoint in its own folder with `route.ts`

## Recent Organizing Changes

1. ✅ Moved `like-button.js` → `app/ui/like-button.tsx`
2. ✅ Removed duplicate/empty files
3. ✅ Cleaned up test HTML files from `public/`
4. ✅ Removed empty `src/lib/posts.ts`

## Recommendations

- Consider removing `my-app/` subdirectory if not needed
- Keep `lib/` and `app/lib/` separate (different purposes)
- All UI components should be in `app/ui/`

