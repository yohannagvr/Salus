import type { SalusIntake } from "./salus-schema";

const BASE_FPL_2026 = 15960;
const PER_ADDITIONAL_PERSON_2026 = 5680;

export interface SavingsMatch {
  medicationId: string;
  medicationName: string;
  dosage: string;
  programType:
    | "Manufacturer Copay Card"
    | "Foundation / PAP Grant"
    | "Prior Auth Appeal Packet";
  programName: string;
  estimatedMonthlySavings: number;
  projectedMonthlyOutOfPocket: number;
  missingFieldsToVerify: string[];
  plainLanguageSummary: string;
  draftAppealRationale: string;
}

export function calculateFplPercentage(
  annualIncome: number,
  householdSize: number
): number {
  const safeSize = Math.max(1, Math.floor(householdSize));
  const fplThreshold =
    BASE_FPL_2026 + (safeSize - 1) * PER_ADDITIONAL_PERSON_2026;
  if (fplThreshold <= 0) return 0;
  return Number(((Math.max(0, annualIncome) / fplThreshold) * 100).toFixed(1));
}

export function matchAssistancePrograms(intake: SalusIntake): {
  fplPercent: number;
  totalMonthlySavings: number;
  matches: SavingsMatch[];
} {
  const fplPercent = calculateFplPercentage(
    intake.annualHouseholdIncome,
    intake.householdSize
  );
  const isPapIncomeEligible = fplPercent <= 300;
  const isCommercialPlan =
    intake.formularyTier !== "Uninsured / High Deductible";

  const matches: SavingsMatch[] = intake.medications.map((med) => {
    const missingFieldsToVerify: string[] = [];
    if (
      !med.diagnosisNote ||
      med.diagnosisNote.toLowerCase().includes("verify") ||
      med.diagnosisNote.toLowerCase().includes("required")
    ) {
      missingFieldsToVerify.push("Confirmed ICD-10 diagnosis code");
    }
    missingFieldsToVerify.push("Prescriber NPI, signature & clinic phone/fax");
    missingFieldsToVerify.push("Insurance member ID & RxBIN/PCN numbers");

    let savingsRate = 0.25;
    let programType: SavingsMatch["programType"] = "Manufacturer Copay Card";
    let programName = `${med.name} Commercial Copay Savings Card`;
    let plainLanguageSummary =
      "A manufacturer savings card can lower your pharmacy counter price if you have commercial insurance and do not use Medicare or Medicaid.";
    let draftAppealRationale = `Patient requests formulary copay assistance alignment for ${med.name} (${med.dosage}) under ${intake.insurancePlan}.`;

    if (isPapIncomeEligible && !isCommercialPlan) {
      savingsRate = 0.85;
      programType = "Foundation / PAP Grant";
      programName = `${med.name} Patient Assistance Program (PAP)`;
      plainLanguageSummary = `At ${fplPercent}% of the 2026 Federal Poverty Level for a household of ${intake.householdSize}, you likely qualify for free or low-cost medicine directly from a patient assistance foundation.`;
      draftAppealRationale = `Applicant household income places patient at ${fplPercent}% of the 2026 HHS Federal Poverty Guidelines (household size ${intake.householdSize}), meeting standard <=300% FPL financial need thresholds for Patient Assistance Program enrollment.`;
    } else if (med.requiresPriorAuth) {
      savingsRate = isCommercialPlan ? 0.65 : 0.5;
      programType = "Prior Auth Appeal Packet";
      programName = "Prior Authorization & Medical Necessity Appeal Packet";
      plainLanguageSummary =
        "Your insurance plan requires extra paperwork from your doctor before paying its share. This draft packet organizes the medical necessity request for your care team.";
      draftAppealRationale = `Requesting Prior Authorization approval for ${med.name} (${med.dosage}) categorized under ${intake.formularyTier} on ${intake.insurancePlan}. Clinical documentation notes: ${med.diagnosisNote || "[Clinician to insert documented clinical rationale]"}.`;
    }

    const estimatedMonthlySavings = Number(
      (med.monthlyRetailCost * savingsRate).toFixed(2)
    );
    const projectedMonthlyOutOfPocket = Number(
      Math.max(0, med.monthlyRetailCost - estimatedMonthlySavings).toFixed(2)
    );

    return {
      medicationId: med.id,
      medicationName: med.name,
      dosage: med.dosage,
      programType,
      programName,
      estimatedMonthlySavings,
      projectedMonthlyOutOfPocket,
      missingFieldsToVerify,
      plainLanguageSummary,
      draftAppealRationale,
    };
  });

  const totalMonthlySavings = Number(
    matches.reduce((sum, item) => sum + item.estimatedMonthlySavings, 0).toFixed(2)
  );

  return { fplPercent, totalMonthlySavings, matches };
}