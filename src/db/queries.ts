import { db } from './index';
import { appraisals, users, payments, vehicleImages } from './schema';
import { eq, desc } from 'drizzle-orm';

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
export async function createAppraisal(data: any) {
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

export async function updateAppraisal(id: number, data: any) {
  return await db.update(appraisals)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(appraisals.id, id))
    .returning();
}

// Payment queries
export async function createPayment(data: any) {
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
