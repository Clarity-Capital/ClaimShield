# ClaimShield DV - Development Guide

## Quick Start

```bash
# Clone and setup
git clone https://github.com/Clarity-Capital/ClaimShield.git
cd ClaimShield
npm install --legacy-peer-deps

# Configure environment
cp .env.example .env.local
# Edit .env.local with your credentials

# Setup database
npm run db:push

# Start development server
npm run dev
```

Visit http://localhost:3000

## Project Structure

```
claimshield-dv/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Landing page
│   │   ├── layout.tsx         # Root layout with Clerk
│   │   ├── dashboard/         # User dashboard
│   │   ├── appraisal/         # Appraisal forms & details
│   │   ├── sign-in/           # Authentication
│   │   └── api/               # API routes
│   ├── components/            # React components
│   ├── db/                    # Database layer
│   │   ├── schema.ts         # Drizzle schema
│   │   ├── index.ts          # DB connection
│   │   └── queries.ts        # Database queries
│   ├── lib/                   # Utility libraries
│   │   ├── calculations/     # DV calculation engine
│   │   ├── pdf/              # PDF generation
│   │   ├── stripe.ts         # Stripe helpers
│   │   └── utils.ts          # Common utilities
│   ├── types/                 # TypeScript types
│   └── middleware.ts          # Clerk middleware
├── public/                    # Static assets
├── drizzle/                   # DB migrations
└── ...config files
```

## Development Workflow

### 1. Creating a New Feature

```bash
# Create a new branch
git checkout -b feature/your-feature-name

# Make your changes
# ... code ...

# Test your changes
npm run dev
npm run build  # Test production build

# Commit and push
git add .
git commit -m "feat: add your feature"
git push origin feature/your-feature-name
```

### 2. Database Changes

When modifying the database schema:

```bash
# 1. Edit src/db/schema.ts
# 2. Generate migration
npm run db:generate

# 3. Apply migration
npm run db:migrate

# Or push directly to database (dev only)
npm run db:push
```

### 3. Adding New API Routes

Create files in `src/app/api/`:

```typescript
// src/app/api/your-route/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';

export async function GET(request: NextRequest) {
  const { userId } = await auth();
  
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Your logic here
  return NextResponse.json({ data: 'your data' });
}
```

### 4. Creating New Pages

Pages use Next.js App Router:

```typescript
// src/app/your-page/page.tsx
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function YourPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/sign-in');
  }

  return (
    <div>
      <h1>Your Page</h1>
    </div>
  );
}
```

## Core Technologies

### Next.js 14 (App Router)

- **Server Components**: Default for all components
- **Client Components**: Add `'use client'` directive when needed
- **API Routes**: In `src/app/api/` directory
- **Middleware**: In `src/middleware.ts`

Learn more: https://nextjs.org/docs

### Clerk Authentication

```typescript
// Server-side (Server Components, API Routes)
import { auth, currentUser } from '@clerk/nextjs/server';

const { userId } = await auth();
const user = await currentUser();

// Client-side (Client Components)
'use client';
import { useUser } from '@clerk/nextjs';

const { user, isLoaded } = useUser();
```

Learn more: https://clerk.com/docs

### Drizzle ORM

```typescript
// Query examples
import { db } from '@/db';
import { appraisals } from '@/db/schema';
import { eq } from 'drizzle-orm';

// Select
const results = await db.select().from(appraisals).where(eq(appraisals.userId, userId));

// Insert
await db.insert(appraisals).values({ ... });

// Update
await db.update(appraisals).set({ ... }).where(eq(appraisals.id, id));
```

Learn more: https://orm.drizzle.team/docs

## Key Files to Understand

### Calculation Engine
`src/lib/calculations/diminishedValue.ts`
- Core business logic for DV calculations
- Anti-17c methodology
- All adjustment factors and multipliers

### Database Schema
`src/db/schema.ts`
- Defines all database tables
- Type definitions for database records

### API Routes
`src/app/api/appraisals/route.ts`
- Handles appraisal creation
- Integrates calculation engine with database

### Appraisal Wizard
`src/components/AppraisalWizard/AppraisalWizard.tsx`
- Multi-step form for creating appraisals
- Client-side form validation

## Coding Standards

### TypeScript

- Use strict mode (already configured)
- Define types for all function parameters and return values
- Avoid `any` type
- Use interfaces for complex objects

### React

- Prefer Server Components when possible
- Use Client Components only when necessary (user interaction, hooks)
- Follow React naming conventions (PascalCase for components)

### Styling

- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Maintain consistent spacing and color schemes

### Database

- Always use parameterized queries (Drizzle handles this)
- Include timestamps (createdAt, updatedAt) on all tables
- Use transactions for related operations

## Common Tasks

### Adding a New Calculation Factor

1. Update `CalculationFactors` type in `src/types/appraisal.ts`
2. Add factor to `calculateDiminishedValue()` in `src/lib/calculations/diminishedValue.ts`
3. Update database schema if persisting the factor
4. Update UI to display the new factor

### Adding a New Page

1. Create directory in `src/app/`
2. Add `page.tsx` file
3. Implement page component
4. Add navigation links where appropriate

### Modifying Database Schema

1. Edit `src/db/schema.ts`
2. Run `npm run db:generate` to create migration
3. Run `npm run db:migrate` to apply migration
4. Update TypeScript types if needed
5. Update queries in `src/db/queries.ts`

## Testing

Currently, the project doesn't have automated tests. When adding tests:

```bash
# Install testing dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom jest

# Run tests
npm test
```

## Environment Variables

Required variables:

```env
DATABASE_URL=postgresql://...
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

Optional variables:

```env
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_...
```

## Troubleshooting

### "Cannot find module" errors
```bash
npm install --legacy-peer-deps
```

### Database connection errors
- Verify DATABASE_URL in .env.local
- Check Neon database is active
- Ensure schema is up to date: `npm run db:push`

### Clerk authentication issues
- Verify keys in .env.local
- Check middleware configuration
- Ensure URLs match in Clerk dashboard

### Build fails
```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
npm run build
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Pull Request Guidelines

- Describe what changes you made and why
- Include screenshots for UI changes
- Ensure build passes: `npm run build`
- Follow existing code style
- Update documentation if needed

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Drizzle ORM Documentation](https://orm.drizzle.team/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Getting Help

- Check existing GitHub issues
- Create a new issue with detailed description
- Include error messages and steps to reproduce
- Mention your environment (OS, Node version, etc.)
