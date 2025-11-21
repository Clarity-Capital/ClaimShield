import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="border-b bg-white/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">🛡️ ClaimShield DV</h1>
            </div>
            <div className="flex items-center gap-4">
              <SignedOut>
                <Link
                  href="/sign-in"
                  className="text-gray-700 hover:text-gray-900"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  Get Started
                </Link>
              </SignedOut>
              <SignedIn>
                <Link
                  href="/dashboard"
                  className="text-gray-700 hover:text-gray-900"
                >
                  Dashboard
                </Link>
                <UserButton afterSignOutUrl="/" />
              </SignedIn>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-20 text-center">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Professional <span className="text-blue-600">Diminished Value</span>
            <br />
            Appraisals
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Fight back against insurance companies with consumer-focused appraisals. 
            Get USPAP-compliant reports that reflect real market value loss.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <SignedOut>
              <Link
                href="/sign-up"
                className="rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white shadow-sm hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Start Free Appraisal
              </Link>
            </SignedOut>
            <SignedIn>
              <Link
                href="/appraisal"
                className="rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white shadow-sm hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                New Appraisal
              </Link>
            </SignedIn>
            <Link
              href="#features"
              className="text-lg font-semibold leading-6 text-gray-900"
            >
              Learn more <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Choose ClaimShield DV?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Built for consumers, attorneys, and professionals who demand accurate valuations
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                <div className="text-4xl mb-4">⚖️</div>
                <h3 className="text-xl font-semibold text-gray-900">USPAP Compliant</h3>
                <p className="mt-2 text-gray-600">
                  Follows professional appraisal standards for legal and insurance credibility
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-semibold text-gray-900">Consumer-Focused</h3>
                <p className="mt-2 text-gray-600">
                  Anti-17c formula designed to reflect real market value loss, not insurance preferences
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-xl font-semibold text-gray-900">Market-Based</h3>
                <p className="mt-2 text-gray-600">
                  Calculations based on actual market impact, vehicle age, and damage severity
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Who It's For Section */}
        <div className="py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Who We Serve
            </h2>
          </div>
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="text-4xl mb-4">🚗</div>
                <h3 className="text-lg font-semibold text-gray-900">Individual Drivers</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Fight insurance companies for fair compensation
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">⚖️</div>
                <h3 className="text-lg font-semibold text-gray-900">Auto Attorneys</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Professional reports for legal proceedings
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">📋</div>
                <h3 className="text-lg font-semibold text-gray-900">Appraisers</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Tools for professional diminished value work
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">🔧</div>
                <h3 className="text-lg font-semibold text-gray-900">Body Shops</h3>
                <p className="mt-2 text-sm text-gray-600">
                  Help customers understand value impact
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600">
            <p className="text-sm">
              © {new Date().getFullYear()} ClaimShield DV. Professional diminished value appraisals.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
