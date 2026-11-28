import { calculateFplPercentage } from "./savings-engine";

export interface CharityCareAssessment {
  fplPercent: number;
  tierLabel: string;
  estimatedDiscountPercent: number;
  estimatedBillReduction: number;
  estimatedRemainingBalance: number;
  plainLanguageGuidance: string;
  draftLetter: string;
}

export function evaluateHospitalCharityCare(params: {
  facilityName: string;
  facilityType: "Nonprofit Hospital" | "Community / County Clinic" | "Private / Urgent Care";
  billAmount: number;
  annualIncome: number;
  householdSize: number;
  isUninsured: boolean;
}): CharityCareAssessment {
  const fplPercent = calculateFplPercentage(params.annualIncome, params.householdSize);
  const safeBill = Math.max(0, params.billAmount);

  let discountPercent = 0;
  let tierLabel = "Standard Financial Hardship / Prompt-Pay Review";
  let plainLanguageGuidance =
    "Above 400% FPL, you can still request an itemized bill audit (to catch duplicate codes) and a 0% interest payment plan or prompt-pay discount.";

  if (fplPercent <= 200) {
    discountPercent = 100;
    tierLabel = "100% Charity Care / Full Financial Assistance Tier (≤200% FPL)";
    plainLanguageGuidance = `At ${fplPercent}% of the 2026 Federal Poverty Level, most nonprofit hospitals and community clinics waive 100% of medically necessary bills under IRS Section 501(r) financial assistance policies.`;
  } else if (fplPercent <= 300) {
    discountPercent = 75;
    tierLabel = "75% Sliding-Scale Financial Assistance Tier (201%–300% FPL)";
    plainLanguageGuidance = `At ${fplPercent}% of the 2026 FPL, you typically qualify for a 75% sliding-scale reduction plus protection against being charged more than Amounts Generally Billed (AGB).`;
  } else if (fplPercent <= 400) {
    discountPercent = 50;
    tierLabel = "50% Hardship & AGB Cap Tier (301%–400% FPL)";
    plainLanguageGuidance = `At ${fplPercent}% of the 2026 FPL, many hospital systems offer a 50% catastrophic or financial hardship discount when bills exceed 10% of household income.`;
  } else if (params.isUninsured) {
    discountPercent = 35;
    tierLabel = "Uninsured Self-Pay Discount Review";
    plainLanguageGuidance =
      "Ask Patient Financial Services for their uninsured self-pay rate (often 30%–45% below gross chargemaster prices) and an itemized CPT-coded bill.";
  }

  const estimatedBillReduction = Number(((safeBill * discountPercent) / 100).toFixed(2));
  const estimatedRemainingBalance = Number(
    Math.max(0, safeBill - estimatedBillReduction).toFixed(2)
  );

  const facilityDisplay = params.facilityName.trim() || "[Hospital / Clinic Name]";
  const draftLetter = `Date: [Insert Date]
To: Patient Financial Services / Financial Assistance Department — ${facilityDisplay}
Subject: Request for Itemized Bill & Financial Assistance (Charity Care) Screening

Hello Financial Assistance Team,

I am writing regarding a balance of $${safeBill.toFixed(2)} for recent care at ${facilityDisplay}. Based on a household size of ${params.householdSize} and annual household income of $${params.annualIncome.toLocaleString()} (${fplPercent}% of the 2026 HHS Federal Poverty Guidelines), I am requesting:

1. A complete itemized statement with CPT/HCPCS billing codes for review.
2. An official Financial Assistance / Charity Care application under your facility's financial assistance policy (${tierLabel}).
3. A temporary hold on collections activity while my financial assistance application is reviewed.

Please send the application packet and confirm receipt. Thank you for your assistance.

Sincerely,
[Patient / Authorized Representative Signature]
[Account / Guarantor Number — Verify Before Sending]`;

  return {
    fplPercent,
    tierLabel,
    estimatedDiscountPercent: discountPercent,
    estimatedBillReduction,
    estimatedRemainingBalance,
    plainLanguageGuidance,
    draftLetter,
  };
}