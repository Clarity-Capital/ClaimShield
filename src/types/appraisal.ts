export interface AppraisalInput {
  // Vehicle information
  year: number;
  make: string;
  model: string;
  mileage: number;
  vin?: string;
  preAccidentValue: number;
  
  // Accident information
  accidentDate: string;
  damageDescription: string;
  repairCost: number;
  
  // Damage factors
  severity: 'minor' | 'moderate' | 'major' | 'severe';
  structuralDamage: boolean;
  airbagDeployment: boolean;
  previousAccidents: number;
}

export interface CalculationFactors {
  basePercentage: number;
  severityMultiplier: number;
  structuralAdjustment: number;
  airbagAdjustment: number;
  historyAdjustment: number;
  ageAdjustment: number;
  mileageAdjustment: number;
  repairRatioAdjustment: number;
}

export interface AppraisalResult {
  diminishedValue: number;
  methodology: string;
  factors: CalculationFactors;
  marketAnalysis: {
    comparableVehicles: number;
    averageMarketImpact: number;
  };
  uspapCompliant: boolean;
  calculatedAt: string;
}

export interface SavedAppraisal extends AppraisalInput {
  id: number;
  userId: string;
  diminishedValue: number;
  calculationFactors: CalculationFactors;
  methodology: string;
  status: 'draft' | 'completed' | 'paid';
  pdfUrl?: string;
  createdAt: string;
  updatedAt: string;
}
