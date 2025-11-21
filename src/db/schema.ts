import { pgTable, text, serial, integer, decimal, timestamp, boolean, jsonb } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  clerkId: text('clerk_id').notNull().unique(),
  email: text('email').notNull(),
  name: text('name'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const appraisals = pgTable('appraisals', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull(),
  
  // Vehicle information
  year: integer('year').notNull(),
  make: text('make').notNull(),
  model: text('model').notNull(),
  mileage: integer('mileage').notNull(),
  vin: text('vin'),
  preAccidentValue: decimal('pre_accident_value', { precision: 10, scale: 2 }).notNull(),
  
  // Accident information
  accidentDate: timestamp('accident_date').notNull(),
  damageDescription: text('damage_description').notNull(),
  repairCost: decimal('repair_cost', { precision: 10, scale: 2 }).notNull(),
  
  // Damage factors
  severity: text('severity').notNull(), // 'minor' | 'moderate' | 'major' | 'severe'
  structuralDamage: boolean('structural_damage').default(false).notNull(),
  airbagDeployment: boolean('airbag_deployment').default(false).notNull(),
  previousAccidents: integer('previous_accidents').default(0).notNull(),
  
  // Calculation results
  diminishedValue: decimal('diminished_value', { precision: 10, scale: 2 }).notNull(),
  calculationFactors: jsonb('calculation_factors').notNull(),
  methodology: text('methodology').notNull(),
  
  // Metadata
  status: text('status').default('draft').notNull(), // 'draft' | 'completed' | 'paid'
  pdfUrl: text('pdf_url'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const payments = pgTable('payments', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull(),
  appraisalId: integer('appraisal_id').notNull(),
  stripePaymentIntentId: text('stripe_payment_intent_id').notNull().unique(),
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  status: text('status').notNull(), // 'pending' | 'succeeded' | 'failed'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const vehicleImages = pgTable('vehicle_images', {
  id: serial('id').primaryKey(),
  appraisalId: integer('appraisal_id').notNull(),
  blobUrl: text('blob_url').notNull(),
  imageType: text('image_type').notNull(), // 'damage' | 'repair' | 'general'
  uploadedAt: timestamp('uploaded_at').defaultNow().notNull(),
});
