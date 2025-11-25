# ClaimShield DV - Deployment Guide

## Prerequisites Checklist

Before deploying, ensure you have accounts for:
- [ ] **GitHub** - Code repository
- [ ] **Vercel** - Hosting platform
- [ ] **Neon** - PostgreSQL database (free tier: 0.5GB)
- [ ] **Clerk** - Authentication (free tier: 10k MAUs)
- [ ] **Stripe** - Payments (optional for initial deployment)

## Step 1: Database Setup (Neon)

1. **Create Neon Account**: Go to https://neon.tech
2. **Create Project**: Name it "claimshield-dv"
3. **Get Connection String**: Copy the connection string from the dashboard
   - Should look like: `postgresql://user:pass@ep-xxx.region.aws.neon.tech/claimshield_dv`
4. **Save for later**: You'll need this for environment variables

## Step 2: Authentication Setup (Clerk)

1. **Create Clerk Account**: Go to https://clerk.com
2. **Create Application**: Name it "ClaimShield DV"
3. **Configure Settings**:
   - Enable Email/Password authentication
   - Set up sign-in/sign-up paths:
     - Sign in URL: `/sign-in`
     - Sign up URL: `/sign-up`
     - After sign in: `/dashboard`
     - After sign up: `/dashboard`
4. **Get API Keys**:
   - Publishable Key: `pk_test_...` (for NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
   - Secret Key: `sk_test_...` (for CLERK_SECRET_KEY)
5. **Save for later**: You'll need these for environment variables

## Step 3: Payments Setup (Stripe) - Optional

1. **Create Stripe Account**: Go to https://stripe.com
2. **Get API Keys** from Dashboard > Developers > API keys:
   - Publishable key: `pk_test_...`
   - Secret key: `sk_test_...`
3. **Save for later**: Add when ready for payments

## Step 4: Local Development Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Clarity-Capital/ClaimShield.git
   cd ClaimShield
   ```

2. **Install dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```
   > ⚠️ **Note:** The `--legacy-peer-deps` flag is used due to peer dependency conflicts with React 19 and some packages.
   > This is a known compatibility issue that may be resolved in future package updates.
   > Review the output of `npm install` for warnings. For more information, see [npm documentation on peer dependencies](https://docs.npmjs.com/cli/v9/configuring-npm/package-json#peerdependencies).

3. **Create `.env.local`**:
   ```bash
   cp .env.example .env.local
   ```

4. **Edit `.env.local`** with your actual credentials:
   ```env
   # Database
   DATABASE_URL=postgresql://[YOUR_NEON_CONNECTION_STRING]

   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_[YOUR_KEY]
   CLERK_SECRET_KEY=sk_test_[YOUR_KEY]
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
   NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

   # Stripe (optional - required for payment features)
   # Note: If not configured, payment features will not work but core appraisal functionality will still be available
   STRIPE_SECRET_KEY=sk_test_[YOUR_KEY]
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_[YOUR_KEY]

   # App Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

5. **Set up the database**:
   ```bash
   npm run db:push
   ```

6. **Run development server**:
   ```bash
   npm run dev
   ```

7. **Open browser**: Navigate to http://localhost:3000

## Step 5: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard

1. **Go to Vercel**: https://vercel.com
2. **Import Project**: Click "Add New" > "Project"
3. **Connect GitHub**: Authorize Vercel to access your GitHub
4. **Select Repository**: Choose "Clarity-Capital/ClaimShield"
5. **Configure Project**:
   - Framework Preset: Next.js
   - Root Directory: `./` (leave default)
   - Build Command: `npm run build`
   - Install Command: `npm install --legacy-peer-deps`
6. **Add Environment Variables**: Copy all from `.env.local` (except `NEXT_PUBLIC_APP_URL`)
7. **Deploy**: Click "Deploy"

### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Add Environment Variables**:
   ```bash
   vercel env add DATABASE_URL production
   vercel env add NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY production
   vercel env add CLERK_SECRET_KEY production
   # ... add all other variables
   ```

5. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

## Step 6: Post-Deployment Configuration

1. **Update Clerk Settings**:
   - Go to Clerk Dashboard
   - Update URLs to use your production domain:
     - Home URL: `https://your-app.vercel.app`
     - Sign in URL: `https://your-app.vercel.app/sign-in`
     - After sign in: `https://your-app.vercel.app/dashboard`

2. **Update Environment Variables**:
   - In Vercel Dashboard, update `NEXT_PUBLIC_APP_URL` to your production URL
   - Redeploy if necessary

3. **Test the Application**:
   - [ ] Visit your production URL
   - [ ] Sign up for a new account
   - [ ] Create a test appraisal
   - [ ] View the appraisal detail page
   - [ ] Check all calculations are correct

## Troubleshooting

### Build Fails

**Error**: "DATABASE_URL environment variable is not set"
- **Solution**: Ensure DATABASE_URL is set in Vercel environment variables

**Error**: "npm install fails with peer dependency errors"
- **Solution**: Use `--legacy-peer-deps` flag in Vercel build settings

### Database Connection Issues

**Error**: Connection timeout to Neon
- **Solution**: Check if database is active (Neon auto-pauses after inactivity)
- **Solution**: Verify connection string is correct
- **Solution**: Ensure IP allowlist is configured (Neon default allows all)

### Clerk Authentication Issues

**Error**: "Clerk: Invalid publishable key"
- **Solution**: Verify key starts with `pk_test_` or `pk_live_`
- **Solution**: Check that key matches your Clerk application

**Error**: Redirect loop after sign-in
- **Solution**: Verify NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL is set correctly
- **Solution**: Check middleware configuration

## Performance Optimization

After successful deployment:

1. **Enable Edge Caching** in Vercel settings
2. **Monitor Database Usage** in Neon dashboard
3. **Set up Error Tracking** (Sentry, LogRocket, etc.)
4. **Configure Analytics** (Vercel Analytics, Plausible, etc.)

## Security Checklist

- [ ] All sensitive keys in environment variables (never in code)
- [ ] `.env.local` is in `.gitignore`
- [ ] HTTPS is enabled (automatic with Vercel)
- [ ] Clerk authentication is properly configured
- [ ] Database uses SSL (automatic with Neon)
- [ ] API routes are protected by middleware

## Maintenance

### Updating the Application

```bash
# Pull latest changes
git pull origin main

# Install any new dependencies
npm install --legacy-peer-deps

# Run database migrations if needed
npm run db:push

# Test locally
npm run dev

# Deploy
git push origin main  # Auto-deploys via Vercel
```

### Database Backups

Neon provides automatic backups. To manually backup:
1. Go to Neon Dashboard
2. Select your project
3. Navigate to "Backups" section
4. Create backup or restore from previous backup

## Support

For issues or questions:
- **GitHub Issues**: https://github.com/Clarity-Capital/ClaimShield/issues
- **Documentation**: See README.md
- **Tech Stack Docs**:
  - Next.js: https://nextjs.org/docs
  - Clerk: https://clerk.com/docs
  - Drizzle: https://orm.drizzle.team/docs
  - Neon: https://neon.tech/docs
