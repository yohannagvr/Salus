import { z } from "zod";

export const MedicationInputSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(1, "Medication name is required"),
  dosage: z.string().trim().min(1, "Dosage is required"),
  monthlyRetailCost: z.number().nonnegative("Retail cost cannot be negative"),
  requiresPriorAuth: z.boolean().default(false),
  diagnosisNote: z.string().trim().optional(),
});

export const SalusIntakeSchema = z.object({
  personaLabel: z.string().optional(),
  patientFullName: z.string().trim().min(1, "Patient name is required"),
  dateOfBirth: z.string().trim().min(1, "Date of birth is required"),
  insurancePlan: z.string().trim().min(1, "Insurance plan is required"),
  formularyTier: z.enum([
    "Tier 1 (Generic)",
    "Tier 2 (Preferred Brand)",
    "Tier 3 (Non-Preferred)",
    "Uninsured / High Deductible",
  ]),
  annualHouseholdIncome: z.number().nonnegative("Income cannot be negative"),
  householdSize: z.number().int().min(1, "Household size must be at least 1").max(15),
  medications: z.array(MedicationInputSchema).min(1, "At least one medication is required"),
});

export type MedicationInput = z.infer<typeof MedicationInputSchema>;
export type SalusIntake = z.infer<typeof SalusIntakeSchema>;

export const DEMO_PERSONAS: Record<"chronicCare" | "underinsuredFamily", SalusIntake> = {
  chronicCare: {
    personaLabel: "Jane Doe — Chronic Asthma & Type 2 Diabetes",
    patientFullName: "Jane Doe",
    dateOfBirth: "1900-01-01",
    insurancePlan: "Silver PPO — High Deductible",
    formularyTier: "Tier 3 (Non-Preferred)",
    annualHouseholdIncome: 28500,
    householdSize: 2,
    medications: [
      {
        id: "med-1",
        name: "Dulaglutide Pen",
        dosage: "1.5 mg/0.5 mL weekly",
        monthlyRetailCost: 890,
        requiresPriorAuth: true,
        diagnosisNote: "Type 2 Diabetes (verify ICD-10 with clinician)",
      },
      {
        id: "med-2",
        name: "Fluticasone-Vilanterol Inhaler",
        dosage: "100-25 mcg daily",
        monthlyRetailCost: 340,
        requiresPriorAuth: false,
        diagnosisNote: "Persistent Asthma",
      },
    ],
  },
  underinsuredFamily: {
    personaLabel: "Carlos Vega — Underinsured Household",
    patientFullName: "Carlos Vega (Demo)",
    dateOfBirth: "1900-01-01",
    insurancePlan: "Bronze HMO / High Out-of-Pocket",
    formularyTier: "Uninsured / High Deductible",
    annualHouseholdIncome: 24000,
    householdSize: 4,
    medications: [
      {
        id: "med-3",
        name: "Apixaban",
        dosage: "5 mg twice daily",
        monthlyRetailCost: 560,
        requiresPriorAuth: true,
        diagnosisNote: "Prescriber PA notes required before filing",
      },
    ],
  },
};