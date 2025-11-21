import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createAppraisal } from '@/db/queries';
import { calculateDiminishedValue } from '@/lib/calculations/diminishedValue';
import { AppraisalInput } from '@/types/appraisal';

export async function POST(request: NextRequest) {
  try {
    const { userId: clerkUserId } = await auth();
    
    if (!clerkUserId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body: AppraisalInput & { userId: string } = await request.json();

    // Calculate diminished value
    const result = calculateDiminishedValue(body);

    // Save to database
    const [appraisal] = await createAppraisal({
      userId: body.userId,
      year: body.year,
      make: body.make,
      model: body.model,
      mileage: body.mileage,
      vin: body.vin,
      preAccidentValue: body.preAccidentValue.toString(),
      accidentDate: new Date(body.accidentDate),
      damageDescription: body.damageDescription,
      repairCost: body.repairCost.toString(),
      severity: body.severity,
      structuralDamage: body.structuralDamage,
      airbagDeployment: body.airbagDeployment,
      previousAccidents: body.previousAccidents,
      diminishedValue: result.diminishedValue.toString(),
      calculationFactors: result.factors,
      methodology: result.methodology,
      status: 'completed',
    });

    return NextResponse.json(appraisal);
  } catch (error) {
    console.error('Error creating appraisal:', error);
    return NextResponse.json(
      { error: 'Failed to create appraisal', message: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
