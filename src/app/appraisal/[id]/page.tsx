import { auth } from '@clerk/nextjs/server';
import { redirect, notFound } from 'next/navigation';
import Link from 'next/link';
import { getAppraisalById } from '@/db/queries';
import { formatCurrency, formatDate, formatPercentage } from '@/lib/utils';
import { CalculationFactors } from '@/types/appraisal';

export default async function AppraisalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/sign-in');
  }

  const { id } = await params;
  const [appraisal] = await getAppraisalById(parseInt(id));

  if (!appraisal || appraisal.userId !== userId) {
    notFound();
  }

  const factors = appraisal.calculationFactors as unknown as CalculationFactors;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="text-blue-600 hover:text-blue-700">
            ← Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {appraisal.year} {appraisal.make} {appraisal.model}
          </h1>
          <p className="mt-2 text-gray-600">
            Appraisal #{appraisal.id} • Created {formatDate(appraisal.createdAt)}
          </p>
        </div>

        <div className="mb-8 rounded-xl bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white shadow-lg">
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">Calculated Diminished Value</h2>
            <div className="text-6xl font-bold mb-4">
              {formatCurrency(Number(appraisal.diminishedValue))}
            </div>
            <p className="text-blue-100">
              Based on consumer-focused market analysis (Anti-17c methodology)
            </p>
          </div>
        </div>

        <div className="mb-8 rounded-lg border bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">Vehicle Information</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <div className="text-sm text-gray-600">Year</div>
              <div className="font-medium">{appraisal.year}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Make & Model</div>
              <div className="font-medium">{appraisal.make} {appraisal.model}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Mileage</div>
              <div className="font-medium">{appraisal.mileage.toLocaleString()} miles</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Pre-Accident Value</div>
              <div className="font-medium">{formatCurrency(Number(appraisal.preAccidentValue))}</div>
            </div>
          </div>
        </div>
        
        <div className="mb-8 rounded-lg border-l-4 border-yellow-400 bg-yellow-50 p-6">
          <h3 className="mb-2 font-semibold text-yellow-900">⚖️ Methodology: {appraisal.methodology}</h3>
          <p className="text-sm text-yellow-800">
            Consumer-focused, market-based approach reflecting real diminished value losses.
          </p>
        </div>
      </main>
    </div>
  );
}
