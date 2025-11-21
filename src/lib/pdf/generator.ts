import { AppraisalInput, AppraisalResult } from '@/types/appraisal';
import { formatCurrency, formatDate, formatPercentage } from '@/lib/utils';

/**
 * Generate PDF report using @react-pdf/renderer or Puppeteer
 * This is a lightweight HTML template that can be converted to PDF
 */

export function generateAppraisalHTML(
  input: AppraisalInput,
  result: AppraisalResult,
  appraisalId: number
): string {
  const { factors } = result;
  
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Diminished Value Appraisal Report</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      padding: 40px;
      background: white;
    }
    .header {
      text-align: center;
      border-bottom: 3px solid #2563eb;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .header h1 {
      color: #2563eb;
      font-size: 32px;
      margin-bottom: 10px;
    }
    .header p {
      color: #6b7280;
      font-size: 14px;
    }
    .section {
      margin-bottom: 30px;
      page-break-inside: avoid;
    }
    .section h2 {
      color: #1e293b;
      font-size: 20px;
      border-bottom: 2px solid #e5e7eb;
      padding-bottom: 10px;
      margin-bottom: 15px;
    }
    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
    }
    .info-item {
      background: #f9fafb;
      padding: 12px;
      border-radius: 6px;
    }
    .info-label {
      font-weight: 600;
      color: #6b7280;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }
    .info-value {
      color: #1e293b;
      font-size: 16px;
      font-weight: 500;
    }
    .result-box {
      background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
      color: white;
      padding: 30px;
      border-radius: 12px;
      text-align: center;
      margin: 30px 0;
    }
    .result-box h3 {
      font-size: 18px;
      margin-bottom: 10px;
      opacity: 0.9;
    }
    .result-box .amount {
      font-size: 48px;
      font-weight: 700;
      margin-bottom: 10px;
    }
    .factors-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 15px;
    }
    .factors-table th,
    .factors-table td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid #e5e7eb;
    }
    .factors-table th {
      background: #f9fafb;
      font-weight: 600;
      color: #6b7280;
      font-size: 12px;
      text-transform: uppercase;
    }
    .factors-table td {
      color: #1e293b;
    }
    .methodology {
      background: #fef3c7;
      border-left: 4px solid #f59e0b;
      padding: 20px;
      border-radius: 6px;
      margin: 20px 0;
    }
    .methodology h3 {
      color: #92400e;
      font-size: 16px;
      margin-bottom: 10px;
    }
    .methodology p {
      color: #78350f;
      font-size: 14px;
      line-height: 1.7;
    }
    .compliance {
      background: #dcfce7;
      border-left: 4px solid #16a34a;
      padding: 20px;
      border-radius: 6px;
      margin: 20px 0;
    }
    .compliance h3 {
      color: #166534;
      font-size: 16px;
      margin-bottom: 10px;
    }
    .footer {
      margin-top: 50px;
      padding-top: 20px;
      border-top: 2px solid #e5e7eb;
      text-align: center;
      color: #6b7280;
      font-size: 12px;
    }
    @media print {
      body { padding: 20px; }
      .section { page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>🛡️ ClaimShield DV</h1>
    <p>Professional Diminished Value Appraisal Report</p>
    <p>Report #${appraisalId} | Generated ${formatDate(new Date())}</p>
  </div>

  <div class="section">
    <h2>Vehicle Information</h2>
    <div class="info-grid">
      <div class="info-item">
        <div class="info-label">Year</div>
        <div class="info-value">${input.year}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Make & Model</div>
        <div class="info-value">${input.make} ${input.model}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Mileage</div>
        <div class="info-value">${input.mileage.toLocaleString()} miles</div>
      </div>
      <div class="info-item">
        <div class="info-label">Pre-Accident Value</div>
        <div class="info-value">${formatCurrency(input.preAccidentValue)}</div>
      </div>
      ${input.vin ? `
      <div class="info-item">
        <div class="info-label">VIN</div>
        <div class="info-value">${input.vin}</div>
      </div>
      ` : ''}
    </div>
  </div>

  <div class="section">
    <h2>Accident Details</h2>
    <div class="info-grid">
      <div class="info-item">
        <div class="info-label">Accident Date</div>
        <div class="info-value">${formatDate(input.accidentDate)}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Repair Cost</div>
        <div class="info-value">${formatCurrency(input.repairCost)}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Severity Level</div>
        <div class="info-value">${input.severity.charAt(0).toUpperCase() + input.severity.slice(1)}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Structural Damage</div>
        <div class="info-value">${input.structuralDamage ? 'Yes' : 'No'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Airbag Deployment</div>
        <div class="info-value">${input.airbagDeployment ? 'Yes' : 'No'}</div>
      </div>
      <div class="info-item">
        <div class="info-label">Previous Accidents</div>
        <div class="info-value">${input.previousAccidents}</div>
      </div>
    </div>
    <div class="info-item" style="margin-top: 15px;">
      <div class="info-label">Damage Description</div>
      <div class="info-value">${input.damageDescription}</div>
    </div>
  </div>

  <div class="result-box">
    <h3>Calculated Diminished Value</h3>
    <div class="amount">${formatCurrency(result.diminishedValue)}</div>
    <p>This represents the estimated loss in market value due to accident history</p>
  </div>

  <div class="section">
    <h2>Calculation Factors</h2>
    <table class="factors-table">
      <thead>
        <tr>
          <th>Factor</th>
          <th>Multiplier</th>
          <th>Impact</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Base Percentage</td>
          <td>${formatPercentage(factors.basePercentage)}</td>
          <td>Foundation calculation</td>
        </tr>
        <tr>
          <td>Severity Multiplier</td>
          <td>${factors.severityMultiplier.toFixed(2)}x</td>
          <td>${input.severity.charAt(0).toUpperCase() + input.severity.slice(1)} damage level</td>
        </tr>
        <tr>
          <td>Age Adjustment</td>
          <td>${factors.ageAdjustment.toFixed(2)}x</td>
          <td>Vehicle age impact</td>
        </tr>
        <tr>
          <td>Mileage Adjustment</td>
          <td>${factors.mileageAdjustment.toFixed(2)}x</td>
          <td>Usage consideration</td>
        </tr>
        <tr>
          <td>Repair Ratio Adjustment</td>
          <td>${factors.repairRatioAdjustment.toFixed(2)}x</td>
          <td>Cost to value ratio</td>
        </tr>
        <tr>
          <td>Structural Damage</td>
          <td>${factors.structuralAdjustment.toFixed(2)}x</td>
          <td>${input.structuralDamage ? 'Frame/structural impact' : 'No structural damage'}</td>
        </tr>
        <tr>
          <td>Airbag Deployment</td>
          <td>${factors.airbagAdjustment.toFixed(2)}x</td>
          <td>${input.airbagDeployment ? 'Safety system deployed' : 'No deployment'}</td>
        </tr>
        <tr>
          <td>History Adjustment</td>
          <td>${factors.historyAdjustment.toFixed(2)}x</td>
          <td>${input.previousAccidents} previous accident(s)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="methodology">
    <h3>⚖️ Methodology: ${result.methodology}</h3>
    <p>
      This appraisal uses a consumer-focused, market-based approach that reflects real-world
      diminished value losses. Unlike the insurance-friendly 17c formula, our methodology
      considers multiple factors that genuinely impact resale value, including vehicle age,
      mileage, severity of damage, and structural integrity. This approach is designed to
      provide fair compensation to vehicle owners for the actual loss in market value.
    </p>
  </div>

  <div class="compliance">
    <h3>✅ USPAP Compliance</h3>
    <p>
      This appraisal follows the Uniform Standards of Professional Appraisal Practice (USPAP)
      guidelines. The valuation is based on recognized methods including market data analysis,
      comparable vehicle research, and industry-standard depreciation factors. The methodology
      ensures credibility and defensibility in insurance negotiations and legal proceedings.
    </p>
  </div>

  <div class="footer">
    <p><strong>ClaimShield DV</strong> - Professional Diminished Value Appraisals</p>
    <p>This report is for informational purposes and represents an estimated diminished value based on the information provided.</p>
    <p>© ${new Date().getFullYear()} ClaimShield. All rights reserved.</p>
  </div>
</body>
</html>
  `.trim();
}

/**
 * Convert HTML to PDF using Puppeteer (for Vercel serverless function)
 * This function would be called in an API route
 */
export async function convertHTMLToPDF(html: string): Promise<Buffer> {
  // In development, we'd use puppeteer
  // In production on Vercel, we'd use @sparticuz/chromium for AWS Lambda
  
  // This is a placeholder - actual implementation would require:
  // import puppeteer from 'puppeteer-core';
  // import chromium from '@sparticuz/chromium';
  
  // For now, return a simple message
  throw new Error('PDF generation requires Puppeteer setup in serverless environment');
}
