import { NextResponse } from "next/server";

interface AdvocatePayload {
  fplPercent: number;
  formularyTier: string;
  medications: Array<{
    name: string;
    dosage: string;
    monthlyRetailCost: number;
    requiresPriorAuth: boolean;
  }>;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AdvocatePayload;
    const medList = Array.isArray(body.medications) ? body.medications : [];
    const medNames =
      medList.map((m) => m.name || "your prescription").join(", ") ||
      "your prescription";
    const isLowIncome = body.fplPercent <= 300;
    const hasPa = medList.some((m) => m.requiresPriorAuth);

    return NextResponse.json({
      source: "public-deterministic-engine",
      headline: isLowIncome
        ? `At ${body.fplPercent}% of the 2026 FPL, prioritize Patient Assistance Programs (PAPs) & 340B clinics.`
        : `Combine manufacturer copay cards with Tier 1 generic formulary checks for ${medNames}.`,
      actionSteps: [
        isLowIncome
          ? "Ask a clinic navigator or manufacturer Patient Assistance Program (PAP) about income-based aid (often ≤300% FPL), which can lower eligible brand drugs to $0–$15/month."
          : "Present commercial copay savings programs at the pharmacy counter before paying out-of-pocket.",
        hasPa
          ? "Confirm your prescriber includes prior therapy notes and clinical rationale when submitting Prior Authorization."
          : "Ask the pharmacist to compare your insurance copay against generic or cash-discount programs.",
        "Discuss lower-cost generic or formulary alternatives with your prescriber before making any medication change.",
      ],
      pharmacistScript: `Hi, I'm filling ${medNames} (${body.formularyTier || "current plan"}). Could you check if any copay card or generic discount applies, and tell me the lowest available price?`,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to generate savings steps right now." },
      { status: 400 }
    );
  }
}