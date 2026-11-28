import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import type { SalusIntake } from "./salus-schema";
import type { SavingsMatch } from "./savings-engine";

export async function buildReviewPacketPdf(
  intake: SalusIntake,
  fplPercent: number,
  selectedMatch: SavingsMatch
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const page1 = pdfDoc.addPage([612, 792]);
  let y = 742;

  const writeLine = (
    page: typeof page1,
    text: string,
    options?: { bold?: boolean; size?: number; color?: ReturnType<typeof rgb> }
  ) => {
    page.drawText(text, {
      x: 48,
      y,
      size: options?.size ?? 10.5,
      font: options?.bold ? boldFont : font,
      color: options?.color ?? rgb(0.12, 0.12, 0.14),
    });
    y -= (options?.size ?? 10.5) + 9;
  };

  writeLine(page1, "SALUS AI ADVOCATE — DRAFT ASSISTANCE & APPEAL PACKET", {
    bold: true,
    size: 13,
    color: rgb(0.55, 0.12, 0.32),
  });
  writeLine(
    page1,
    "WARNING — REVIEW BEFORE SUBMITTING: Verify all blank fields with a clinician or advocate.",
    { bold: true, size: 10, color: rgb(0.68, 0.1, 0.1) }
  );
  y -= 8;

  writeLine(page1, "1. Patient & Household Eligibility Snapshot", { bold: true, size: 11.5 });
  writeLine(page1, `Applicant Name: ${intake.patientFullName}`);
  writeLine(page1, `Date of Birth: ${intake.dateOfBirth}`);
  writeLine(page1, `Insurance Plan: ${intake.insurancePlan} (${intake.formularyTier})`);
  writeLine(
    page1,
    `2026 Federal Poverty Level (FPL): ${fplPercent}% (Household Size: ${intake.householdSize})`
  );
  y -= 8;

  writeLine(page1, "2. Matched Assistance Program & Savings Estimate", {
    bold: true,
    size: 11.5,
  });
  writeLine(page1, `Program: ${selectedMatch.programName} (${selectedMatch.programType})`);
  writeLine(page1, `Medication: ${selectedMatch.medicationName} — ${selectedMatch.dosage}`);
  writeLine(
    page1,
    `Estimated Monthly Savings: $${selectedMatch.estimatedMonthlySavings.toFixed(2)} | Est. Out-of-Pocket: $${selectedMatch.projectedMonthlyOutOfPocket.toFixed(2)}/mo`
  );
  y -= 8;

  writeLine(page1, "3. Fields Left Blank for Human / Clinical Verification", {
    bold: true,
    size: 11.5,
  });
  for (const field of selectedMatch.missingFieldsToVerify) {
    writeLine(page1, `[  ] ${field}: __________________________________________`);
  }

  const page2 = pdfDoc.addPage([612, 792]);
  y = 742;

  writeLine(page2, "PAGE 2 — CLINICAL NECESSITY & ATTESTATION WORKSHEET", {
    bold: true,
    size: 12.5,
    color: rgb(0.55, 0.12, 0.32),
  });
  writeLine(
    page2,
    "Salus never fabricates diagnosis codes or signs forms on behalf of patients or providers.",
    { size: 9.5, color: rgb(0.35, 0.35, 0.4) }
  );
  y -= 10;

  writeLine(page2, "Draft Rationale Summary (Clinician Review Required):", {
    bold: true,
    size: 11,
  });
  const words = selectedMatch.draftAppealRationale.split(" ");
  let currentLine = "";
  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (testLine.length > 82) {
      writeLine(page2, currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) writeLine(page2, currentLine);

  y -= 14;
  writeLine(page2, "Prescriber & Patient Verification Signatures:", {
    bold: true,
    size: 11,
  });
  writeLine(page2, "Prescriber Name & NPI: __________________________________________________");
  writeLine(page2, "Prescriber Signature & Date: ____________________________________________");
  writeLine(page2, "Patient / Authorized Representative Signature & Date: _______________________");

  return pdfDoc.save();
}