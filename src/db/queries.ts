import { db } from './index';
import { appraisals, users, payments, vehicleImages } from './schema';
import { eq, desc } from 'drizzle-orm';
import type { CalculationFactors } from '@/types/appraisal';

// Type definitions for database operations
export interface CreateAppraisalData {
  userId: string;
  year: number;
  make: string;
  model: string;
  mileage: number;
  vin?: string;
  preAccidentValue: string;
  accidentDate: Date;
  damageDescription: string;
  repairCost: string;
  severity: string;
  structuralDamage: boolean;
  airbagDeployment: boolean;
  previousAccidents: number;
  diminishedValue: string;
  calculationFactors: CalculationFactors;
  methodology: string;
  status: string;
}

export interface UpdateAppraisalData {
  year?: number;
  make?: string;
  model?: string;
  mileage?: number;
  vin?: string;
  preAccidentValue?: string;
  accidentDate?: Date;
  damageDescription?: string;
  repairCost?: string;
  severity?: string;
  structuralDamage?: boolean;
  airbagDeployment?: boolean;
  previousAccidents?: number;
  diminishedValue?: string;
  calculationFactors?: CalculationFactors;
  methodology?: string;
  status?: string;
  pdfUrl?: string;
}

export interface CreatePaymentData {
  userId: string;
  appraisalId: number;
  stripePaymentIntentId: string;
  amount: string;
  status: string;
}

// User queries
export async function createUser(clerkId: string, email: string, name?: string) {
  return await db.insert(users).values({
    clerkId,
    email,
    name,
  }).returning();
}

export async function getUserByClerkId(clerkId: string) {
  return await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);
}

// Appraisal queries
export async function createAppraisal(data: CreateAppraisalData) {
  return await db.insert(appraisals).values(data).returning();
}

export async function getAppraisalById(id: number) {
  return await db.select().from(appraisals).where(eq(appraisals.id, id)).limit(1);
}

export async function getAppraisalsByUserId(userId: string) {
  return await db.select().from(appraisals)
    .where(eq(appraisals.userId, userId))
    .orderBy(desc(appraisals.createdAt));
}

export async function updateAppraisal(id: number, data: UpdateAppraisalData) {
  return await db.update(appraisals)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(appraisals.id, id))
    .returning();
}

// Payment queries
export async function createPayment(data: CreatePaymentData) {
  return await db.insert(payments).values(data).returning();
}

export async function getPaymentByIntentId(intentId: string) {
  return await db.select().from(payments)
    .where(eq(payments.stripePaymentIntentId, intentId))
    .limit(1);
}

// Vehicle images queries
export async function addVehicleImage(appraisalId: number, blobUrl: string, imageType: string) {
  return await db.insert(vehicleImages).values({
    appraisalId,
    blobUrl,
    imageType,
  }).returning();
}

export async function getVehicleImages(appraisalId: number) {
  return await db.select().from(vehicleImages)
    .where(eq(vehicleImages.appraisalId, appraisalId));
}
