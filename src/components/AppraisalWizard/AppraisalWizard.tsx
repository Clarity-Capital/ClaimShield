'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AppraisalInput } from '@/types/appraisal';

interface AppraisalWizardProps {
  userId: string;
}

export default function AppraisalWizard({ userId }: AppraisalWizardProps) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<AppraisalInput>>({
    severity: 'moderate',
    structuralDamage: false,
    airbagDeployment: false,
    previousAccidents: 0,
  });

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/appraisals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, userId }),
      });

      if (!response.ok) throw new Error('Failed to create appraisal');

      const result = await response.json();
      router.push(`/appraisal/${result.id}`);
    } catch (error) {
      console.error('Error creating appraisal:', error);
      alert('Failed to create appraisal. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link href="/dashboard" className="text-blue-600 hover:text-blue-700 mb-4 inline-block">
          ← Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">
          New Diminished Value Appraisal
        </h1>
        <p className="mt-2 text-gray-600">
          Complete all fields to calculate your vehicle's diminished value
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Step {step} of 3</span>
          <span className="text-sm text-gray-600">{Math.round((step / 3) * 100)}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="rounded-lg border bg-white p-6 shadow-sm">
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Vehicle Information
              </h2>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-2">
                    Year *
                  </label>
                  <input
                    id="year"
                    type="number"
                    required
                    min="1990"
                    max={new Date().getFullYear() + 1}
                    value={formData.year || ''}
                    onChange={(e) => handleChange('year', parseInt(e.target.value))}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="mileage" className="block text-sm font-medium text-gray-700 mb-2">
                    Mileage *
                  </label>
                  <input
                    id="mileage"
                    type="number"
                    required
                    min="0"
                    value={formData.mileage || ''}
                    onChange={(e) => handleChange('mileage', parseInt(e.target.value))}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="make" className="block text-sm font-medium text-gray-700 mb-2">
                  Make *
                </label>
                <input
                  id="make"
                  type="text"
                  required
                  value={formData.make || ''}
                  onChange={(e) => handleChange('make', e.target.value)}
                  placeholder="e.g., Toyota"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="model" className="block text-sm font-medium text-gray-700 mb-2">
                  Model *
                </label>
                <input
                  id="model"
                  type="text"
                  required
                  value={formData.model || ''}
                  onChange={(e) => handleChange('model', e.target.value)}
                  placeholder="e.g., Camry"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="vin" className="block text-sm font-medium text-gray-700 mb-2">
                  VIN (Optional)
                </label>
                <input
                  id="vin"
                  type="text"
                  value={formData.vin || ''}
                  onChange={(e) => handleChange('vin', e.target.value)}
                  placeholder="17-character VIN"
                  maxLength={17}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="preAccidentValue" className="block text-sm font-medium text-gray-700 mb-2">
                  Pre-Accident Value ($) *
                </label>
                <input
                  id="preAccidentValue"
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={formData.preAccidentValue || ''}
                  onChange={(e) => handleChange('preAccidentValue', parseFloat(e.target.value))}
                  placeholder="e.g., 25000"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Accident Details
              </h2>

              <div>
                <label htmlFor="accidentDate" className="block text-sm font-medium text-gray-700 mb-2">
                  Accident Date *
                </label>
                <input
                  id="accidentDate"
                  type="date"
                  required
                  value={formData.accidentDate || ''}
                  onChange={(e) => handleChange('accidentDate', e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="repairCost" className="block text-sm font-medium text-gray-700 mb-2">
                  Repair Cost ($) *
                </label>
                <input
                  id="repairCost"
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={formData.repairCost || ''}
                  onChange={(e) => handleChange('repairCost', parseFloat(e.target.value))}
                  placeholder="e.g., 8000"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor="damageDescription" className="block text-sm font-medium text-gray-700 mb-2">
                  Damage Description *
                </label>
                <textarea
                  id="damageDescription"
                  required
                  value={formData.damageDescription || ''}
                  onChange={(e) => handleChange('damageDescription', e.target.value)}
                  placeholder="Describe the damage to the vehicle..."
                  rows={4}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Damage Factors
              </h2>

              <div>
                <label htmlFor="severity" className="block text-sm font-medium text-gray-700 mb-2">
                  Severity Level *
                </label>
                <select
                  id="severity"
                  required
                  value={formData.severity}
                  onChange={(e) => handleChange('severity', e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="minor">Minor</option>
                  <option value="moderate">Moderate</option>
                  <option value="major">Major</option>
                  <option value="severe">Severe</option>
                </select>
              </div>

              <div className="space-y-4">
                <label htmlFor="structuralDamage" className="flex items-center">
                  <input
                    id="structuralDamage"
                    type="checkbox"
                    checked={formData.structuralDamage || false}
                    onChange={(e) => handleChange('structuralDamage', e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">
                    Structural/Frame Damage
                  </span>
                </label>

                <label htmlFor="airbagDeployment" className="flex items-center">
                  <input
                    id="airbagDeployment"
                    type="checkbox"
                    checked={formData.airbagDeployment || false}
                    onChange={(e) => handleChange('airbagDeployment', e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">
                    Airbag Deployment
                  </span>
                </label>
              </div>

              <div>
                <label htmlFor="previousAccidents" className="block text-sm font-medium text-gray-700 mb-2">
                  Previous Accidents *
                </label>
                <input
                  id="previousAccidents"
                  type="number"
                  required
                  min="0"
                  value={formData.previousAccidents || 0}
                  onChange={(e) => handleChange('previousAccidents', parseInt(e.target.value))}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="rounded-lg border border-gray-300 px-6 py-2 font-medium text-gray-700 hover:bg-gray-50"
            >
              Previous
            </button>
          )}
          
          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="ml-auto rounded-lg bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              disabled={loading}
              className="ml-auto rounded-lg bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? 'Calculating...' : 'Calculate Diminished Value'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
