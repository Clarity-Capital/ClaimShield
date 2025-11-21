import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getAppraisalsByUserId } from '@/db/queries';
import { formatCurrency, formatDate } from '@/lib/utils';

export default async function DashboardPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/sign-in');
  }

  const user = await currentUser();
  const appraisals = await getAppraisalsByUserId(userId);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              🛡️ ClaimShield DV
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                {user?.firstName || user?.emailAddresses[0]?.emailAddress}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Your Appraisals
            </h1>
            <p className="mt-2 text-gray-600">
              Manage and review your diminished value appraisals
            </p>
          </div>
          <Link
            href="/appraisal"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
          >
            + New Appraisal
          </Link>
        </div>

        {appraisals.length === 0 ? (
          <div className="rounded-lg border-2 border-dashed border-gray-300 bg-white p-12 text-center">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No appraisals yet
            </h3>
            <p className="text-gray-600 mb-6">
              Get started by creating your first diminished value appraisal
            </p>
            <Link
              href="/appraisal"
              className="inline-block rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
            >
              Create Appraisal
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {appraisals.map((appraisal) => (
              <div
                key={appraisal.id}
                className="rounded-lg border bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {appraisal.year} {appraisal.make} {appraisal.model}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {appraisal.mileage.toLocaleString()} miles
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        appraisal.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : appraisal.status === 'paid'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {appraisal.status}
                    </span>
                  </div>
                </div>

                <div className="mb-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Pre-Accident Value:</span>
                    <span className="font-medium">
                      {formatCurrency(Number(appraisal.preAccidentValue))}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Repair Cost:</span>
                    <span className="font-medium">
                      {formatCurrency(Number(appraisal.repairCost))}
                    </span>
                  </div>
                  <div className="border-t pt-2 flex justify-between">
                    <span className="font-semibold text-gray-900">Diminished Value:</span>
                    <span className="text-lg font-bold text-blue-600">
                      {formatCurrency(Number(appraisal.diminishedValue))}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-gray-500 mb-4">
                  Created {formatDate(appraisal.createdAt)}
                </div>

                <div className="flex gap-2">
                  <Link
                    href={`/appraisal/${appraisal.id}`}
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-center text-sm font-medium hover:bg-gray-50"
                  >
                    View Details
                  </Link>
                  {appraisal.pdfUrl && (
                    <a
                      href={appraisal.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white hover:bg-blue-700"
                    >
                      Download PDF
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
