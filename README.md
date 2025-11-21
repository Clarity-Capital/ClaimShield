# ClaimShield DV

Professional diminished value appraisals for accident vehicles. Built for consumers, attorneys, professional appraisers, and body shops.

## 🎯 Core Philosophy

- **Consumer-Focused**: NOT insurance-friendly
- **Anti-17c Formula**: Market-based calculations that reflect real value loss
- **USPAP Compliant**: Professional standards for legal defensibility
- **Modern UI**: Clean, intuitive interface inspired by best practices

## 🚀 Tech Stack

- **Frontend**: Next.js 14 (App Router), React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (serverless functions)
- **Database**: Neon PostgreSQL with Drizzle ORM
- **Authentication**: Clerk (10k MAUs free tier)
- **File Storage**: Vercel Blob (1GB free)
- **Payments**: Stripe (transaction-based)
- **PDF Generation**: Puppeteer/React-PDF
- **Hosting**: Vercel

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 20+ and npm
- PostgreSQL database (Neon recommended)
- Clerk account for authentication
- Stripe account for payments (optional for development)

### Installation

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/Clarity-Capital/ClaimShield.git
   cd ClaimShield
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your credentials
   ```

3. Set up the database:
   ```bash
   npm run db:push
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## 🧮 Calculation Methodology

ClaimShield DV uses a **market-based, consumer-focused approach** instead of the insurance-friendly 17c formula:

- **Base Percentage**: 12-35% (higher than 17c's 10% cap)
- **Severity Multipliers**: 0.75x (minor) to 1.8x (severe)
- **Structural Damage**: +35% multiplier
- **Airbag Deployment**: +25% multiplier
- **Age/Mileage Adjustments**: Favor newer, low-mileage vehicles
- **USPAP Compliant**: Defensible in legal proceedings

## 👥 Target Users

1. **Individual Drivers**: Fight insurance companies for fair compensation
2. **Auto Injury Attorneys**: Professional reports for client cases
3. **Professional Appraisers**: Tools for DV appraisal business
4. **Body Shops**: Help customers understand value impact

---

**Built with ❤️ for consumers fighting unfair insurance valuations**
