"use client";

import React, { useMemo, useState } from "react";
import {
  DEMO_PERSONAS,
  SalusIntakeSchema,
  type MedicationInput,
  type SalusIntake,
} from "../lib/salus-schema";
import { matchAssistancePrograms, type SavingsMatch } from "../lib/savings-engine";
import { buildReviewPacketPdf } from "../lib/pdf-packet";
import { logSafeEvent } from "../lib/safe-logger";
import {
  MEDICATION_ALTERNATIVES,
  fetchRxNormSuggestions,
  searchOpenFdaAlternatives,
  fetchRealPharmaciesByZip,
  type MedicationAlternative,
  type PharmacyLocation,
} from "../lib/pharmacy-tools";
import { evaluateHospitalCharityCare } from "../lib/charity-care";

type ActiveView =
  | "home"
  | "advocate"
  | "charity"
  | "alternatives"
  | "pharmacy"
  | "mission";

const STEPS = [
  { num: 1, label: "Intake & Upload" },
  { num: 2, label: "Instant Savings & AI" },
  { num: 3, label: "Draft Packet & Clinic Checklist" },
  { num: 4, label: "Review & Export" },
] as const;

const CLINIC_CHECKLIST_ITEMS = [
  "Prescriber Name, National Provider Identifier (NPI), & Wet/Digital Signature",
  "Confirmed ICD-10 Diagnosis Code(s) from Clinical Chart Notes",
  "Insurance Member ID, Group Number, RxBIN, & RxPCN (from front/back of card)",
  "Proof of Household Income (recent pay stub, tax return, or clinic attestation)",
  "Clinic / Facility Tax ID & Fax Number for Direct Manufacturer PAP Routing",
];

export default function SalusHomePage() {
  const [view, setView] = useState<ActiveView>("home");
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [intake, setIntake] = useState<SalusIntake>(DEMO_PERSONAS.chronicCare);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [selectedMatchIndex, setSelectedMatchIndex] = useState<number>(0);
  const [humanConfirmed, setHumanConfirmed] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [clinicMode, setClinicMode] = useState<boolean>(true);
  const [checkedAttachments, setCheckedAttachments] = useState<Record<string, boolean>>({});

  // AI Cost-Savings Coach state
  const [aiCoach, setAiCoach] = useState<{
    headline: string;
    actionSteps: string[];
    pharmacistScript: string;
    source: string;
  } | null>(null);
  const [isLoadingAiCoach, setIsLoadingAiCoach] = useState<boolean>(false);

  // Hospital & Clinic Charity Care state
  const [facilityName, setFacilityName] = useState<string>("");
  const [facilityType, setFacilityType] = useState<
    "Nonprofit Hospital" | "Community / County Clinic" | "Private / Urgent Care"
  >("Nonprofit Hospital");
  const [billAmount, setBillAmount] = useState<number>(2400);
  const [charityIncome, setCharityIncome] = useState<number>(26000);
  const [charityHouseholdSize, setCharityHouseholdSize] = useState<number>(3);
  const [charityUninsured, setCharityUninsured] = useState<boolean>(true);
  const [copiedCharityLetter, setCopiedCharityLetter] = useState<boolean>(false);

  // Live Alternatives + "Ask Your Doctor" Discussion Note state
  const [altSearch, setAltSearch] = useState<string>("");
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
  const [liveSuggestions, setLiveSuggestions] = useState<string[]>([]);
  const [liveAlternatives, setLiveAlternatives] = useState<MedicationAlternative[]>(
    MEDICATION_ALTERNATIVES
  );
  const [isSearchingMeds, setIsSearchingMeds] = useState<boolean>(false);
  const [doctorNoteItems, setDoctorNoteItems] = useState<MedicationAlternative[]>([]);
  const [copiedDoctorNote, setCopiedDoctorNote] = useState<boolean>(false);

  // Real ZIP Pharmacy Finder state
  const [zipInput, setZipInput] = useState<string>("");
  const [resolvedZip, setResolvedZip] = useState<string>("");
  const [cityState, setCityState] = useState<string>("");
  const [pharmacies, setPharmacies] = useState<PharmacyLocation[]>([]);
  const [pharmacyError, setPharmacyError] = useState<string | null>(null);
  const [isSearchingPharmacies, setIsSearchingPharmacies] = useState<boolean>(false);

  const summary = useMemo(() => matchAssistancePrograms(intake), [intake]);
  const selectedMatch: SavingsMatch | undefined =
    summary.matches[selectedMatchIndex] ?? summary.matches[0];

  const charityAssessment = useMemo(
    () =>
      evaluateHospitalCharityCare({
        facilityName,
        facilityType,
        billAmount,
        annualIncome: charityIncome,
        householdSize: charityHouseholdSize,
        isUninsured: charityUninsured,
      }),
    [
      facilityName,
      facilityType,
      billAmount,
      charityIncome,
      charityHouseholdSize,
      charityUninsured,
    ]
  );

  React.useEffect(() => {
    let active = true;
    setIsSearchingMeds(true);

    const timer = setTimeout(async () => {
      const [sugs, alts] = await Promise.all([
        fetchRxNormSuggestions(altSearch),
        searchOpenFdaAlternatives(altSearch),
      ]);
      if (!active) return;
      setLiveSuggestions(sugs);
      setLiveAlternatives(alts);
      setIsSearchingMeds(false);
    }, 200);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [altSearch]);

  async function generateAiSavingsStrategy(
    fplPercent: number,
    currentIntake: SalusIntake
  ) {
    setIsLoadingAiCoach(true);
    try {
      const res = await fetch("/api/ai-advocate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fplPercent,
          formularyTier: currentIntake.formularyTier,
          medications: currentIntake.medications.map((m) => ({
            name: m.name,
            dosage: m.dosage,
            monthlyRetailCost: m.monthlyRetailCost,
            requiresPriorAuth: m.requiresPriorAuth,
          })),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setAiCoach(data);
        return;
      }
    } catch {
      // Fall through to deterministic local summary if route isn't present
    } finally {
      setIsLoadingAiCoach(false);
    }

    setAiCoach({
      headline: `Deterministic 2026 FPL & Assistance Summary (${fplPercent}% FPL)`,
      actionSteps: [
        "Compare cash/discount pricing against your retail quote before paying at the counter.",
        "Ask your prescriber whether a generic or preferred formulary equivalent fits your care plan.",
        "Gather income documentation and prescriber NPI details for manufacturer PAP or clinic aid.",
      ],
      pharmacistScript:
        "Could you check cash/generic pricing and whether any manufacturer copay or assistance program applies to my prescriptions today?",
      source: "Deterministic Local Summary",
    });
  }

  async function handleZipSearch(e: React.FormEvent) {
    e.preventDefault();
    const clean = zipInput.replace(/\D/g, "").slice(0, 5);
    if (clean.length < 5) {
      setPharmacyError("Please enter a valid 5-digit U.S. ZIP code.");
      return;
    }

    setIsSearchingPharmacies(true);
    setPharmacyError(null);
    try {
      const data = await fetchRealPharmaciesByZip(clean);
      setResolvedZip(data.resolvedZip);
      setCityState(data.cityState);
      setPharmacies(data.pharmacies);
      if (data.pharmacies.length === 0) {
        setPharmacyError(`No pharmacies found near ZIP ${clean}.`);
      }
      logSafeEvent("pharmacy_zip_searched", {
        zipPrefix: clean.slice(0, 3),
        count: data.pharmacies.length,
      });
    } catch (err) {
      setPharmacies([]);
      setPharmacyError(
        err instanceof Error ? err.message : "Could not look up pharmacies right now."
      );
    } finally {
      setIsSearchingPharmacies(false);
    }
  }

  function handlePrescriptionUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    setIntake(DEMO_PERSONAS.chronicCare);
    setValidationError(null);
    logSafeEvent("ephemeral_prescription_uploaded", {
      fileType: file.type || "unknown",
    });
  }

  function applyDemoPersona(key: keyof typeof DEMO_PERSONAS) {
    setIntake(DEMO_PERSONAS[key]);
    setSelectedMatchIndex(0);
    setHumanConfirmed(false);
    setValidationError(null);
    logSafeEvent("demo_persona_selected", { persona: key });
  }

  function updateMedication(index: number, patch: Partial<MedicationInput>) {
    const nextMeds = intake.medications.map((med, idx) =>
      idx === index ? { ...med, ...patch } : med
    );
    setIntake({ ...intake, medications: nextMeds });
  }

  function addMedication() {
    const newMed: MedicationInput = {
      id: `med-${Date.now()}`,
      name: "",
      dosage: "",
      monthlyRetailCost: 0,
      requiresPriorAuth: false,
      diagnosisNote: "",
    };
    setIntake({ ...intake, medications: [...intake.medications, newMed] });
  }

  function removeMedication(index: number) {
    if (intake.medications.length <= 1) return;
    const nextMeds = intake.medications.filter((_, idx) => idx !== index);
    setIntake({ ...intake, medications: nextMeds });
    setSelectedMatchIndex(0);
  }

  function handleContinueToStep2(e: React.FormEvent) {
    e.preventDefault();
    const parsed = SalusIntakeSchema.safeParse(intake);
    if (!parsed.success) {
      setValidationError(
        parsed.error.issues[0]?.message ?? "Please complete all required fields."
      );
      return;
    }
    setValidationError(null);
    setStep(2);
    void generateAiSavingsStrategy(summary.fplPercent, parsed.data);
    logSafeEvent("intake_validated", {
      medicationCount: parsed.data.medications.length,
    });
  }

  async function handleDownloadPdf() {
    if (!selectedMatch || !humanConfirmed) return;
    setIsExporting(true);
    try {
      const pdfBytes = await buildReviewPacketPdf(
        intake,
        summary.fplPercent,
        selectedMatch
      );
      const safeBytes = new Uint8Array(pdfBytes);
      const blob = new Blob([safeBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `salus-${selectedMatch.medicationName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")}-packet.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      logSafeEvent("review_packet_downloaded", {
        programType: selectedMatch.programType,
      });
    } finally {
      setIsExporting(false);
    }
  }

  function toggleDoctorNoteItem(item: MedicationAlternative) {
    setDoctorNoteItems((prev) => {
      const exists = prev.some(
        (x) =>
          x.brandOrTarget === item.brandOrTarget &&
          x.genericOrAlternative === item.genericOrAlternative
      );
      if (exists) {
        return prev.filter(
          (x) =>
            !(
              x.brandOrTarget === item.brandOrTarget &&
              x.genericOrAlternative === item.genericOrAlternative
            )
        );
      }
      return [...prev, item];
    });
    setCopiedDoctorNote(false);
  }

  const formattedDoctorNote = useMemo(() => {
    if (doctorNoteItems.length === 0) return "";
    const lines = doctorNoteItems.map(
      (item, idx) =>
        `${idx + 1}. Current Rx: ${item.brandOrTarget} (est. $${item.typicalRetailMonthly}/mo) -> Ask about: ${item.genericOrAlternative} (est. ~$${item.estimatedDiscountMonthly}/mo).`
    );
    return `Questions for My Prescriber / Pharmacist:\n\n${lines.join(
      "\n"
    )}\n\nCould we review whether any of these lower-cost formulary alternatives or patient assistance programs are clinically appropriate for me?`;
  }, [doctorNoteItems]);

  const charityLetterText = useMemo(() => {
    const targetFacility =
      facilityName.trim() || "Patient Financial Services / Billing Department";
    return `Date: ${new Date().toLocaleDateString("en-US")}\nTo: ${targetFacility} (${facilityType})\n\nSubject: Request for Itemized Bill, Financial Assistance / Charity Care Screening, and Account Hold\n\nDear Billing & Financial Assistance Team,\n\nI am requesting a complete itemized statement with CPT/HCPCS codes for my account, along with your hospital/clinic financial assistance policy and charity care application.\n\nBased on a household size of ${charityHouseholdSize} and estimated annual income of $${charityIncome.toLocaleString()}, estimated Federal Poverty Level standing is approximately ${charityAssessment.fplPercent}%. Estimated charity care reduction tier: ${charityAssessment.tierLabel}.\n\nPlease place a temporary hold on collection activity while I review and submit my financial assistance documentation.\n\nSincerely,\nPatient / Household Representative`;
  }, [
    facilityName,
    facilityType,
    charityHouseholdSize,
    charityIncome,
    charityAssessment,
  ]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background:
          "radial-gradient(circle at top right, #d1fae5 0%, #f7fbf9 42%, #ffffff 100%)",
        color: "#1c2421",
        fontFamily: "inherit",
      }}
    >
      {/* Top Navigation Bar */}
      <header
        style={{
          borderBottom: "1px solid #a7f3d0",
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(8px)",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div
          style={{
            maxWidth: "1080px",
            margin: "0 auto",
            padding: "14px 24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <button
            type="button"
            onClick={() => setView("home")}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontFamily: "inherit",
            }}
          >
            <span
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "10px",
                backgroundColor: "#15803d",
                color: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "17px",
                fontWeight: 700,
              }}
            >
              S
            </span>
            <span
              style={{
                fontSize: "22px",
                fontWeight: 700,
                color: "#14532d",
                letterSpacing: "-0.02em",
              }}
            >
              Salus
            </span>
          </button>

          <nav style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {(
              [
                { id: "home", label: "Home" },
                { id: "advocate", label: "Rx Savings & AI" },
                { id: "charity", label: "Hospital Charity Care" },
                { id: "alternatives", label: "Find Alternatives" },
                { id: "pharmacy", label: "Nearest Pharmacy" },
                { id: "mission", label: "Our Mission" },
              ] as const
            ).map((nav) => {
              const active = view === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => setView(nav.id)}
                  style={{
                    padding: "8px 13px",
                    borderRadius: "999px",
                    border: active ? "1px solid #15803d" : "1px solid transparent",
                    backgroundColor: active ? "#ecfdf5" : "transparent",
                    color: active ? "#166534" : "#3f4a45",
                    fontSize: "13px",
                    fontWeight: active ? 600 : 500,
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  {nav.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main
        style={{
          flex: 1,
          width: "100%",
          maxWidth: "1080px",
          boxSizing: "border-box",
          margin: "0 auto",
          padding: "40px 24px 64px",
        }}
      >
        {/* VIEW 1: HOME PAGE */}
        {view === "home" && (
          <div style={{ display: "grid", gap: "32px" }}>
            <section
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #bbf7d0",
                borderRadius: "28px",
                padding: "44px 36px",
                boxShadow: "0 12px 32px rgba(21, 128, 61, 0.06)",
                display: "grid",
                gap: "18px",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <span
                  style={{
                    backgroundColor: "#dcfce7",
                    color: "#166534",
                    fontSize: "12px",
                    fontWeight: 600,
                    padding: "6px 14px",
                    borderRadius: "999px",
                  }}
                >
                  Human-Verified Healthcare Navigation
                </span>
                <span
                  style={{
                    backgroundColor: "#f3f6f4",
                    color: "#3f4a45",
                    fontSize: "12px",
                    fontWeight: 500,
                    padding: "6px 14px",
                    borderRadius: "999px",
                  }}
                >
                  Ephemeral &amp; HIPAA-Safe • Zero PHI Stored
                </span>
              </div>

              <h1
                style={{
                  fontSize: "clamp(28px, 4.4vw, 42px)",
                  fontWeight: 700,
                  lineHeight: 1.18,
                  letterSpacing: "-0.025em",
                  margin: 0,
                  maxWidth: "820px",
                  color: "#14261c",
                }}
              >
                Salus, An AI advocate that eliminates medical debt and delivers
                instant savings.
              </h1>

              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.65,
                  color: "#4b5852",
                  maxWidth: "720px",
                  margin: 0,
                }}
              >
                Built for low-income families, chronic-care patients, and community
                clinics—check prescription savings, screen hospital bills for charity
                care, compare generic alternatives, and prepare human-reviewed packets
                in minutes.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "6px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setView("advocate");
                  }}
                  style={{
                    padding: "14px 22px",
                    borderRadius: "14px",
                    border: "none",
                    backgroundColor: "#15803d",
                    color: "#ffffff",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                    boxShadow: "0 6px 18px rgba(21, 128, 61, 0.22)",
                    fontFamily: "inherit",
                  }}
                >
                  Upload Prescription &amp; Start Savings →
                </button>

                <button
                  type="button"
                  onClick={() => setView("charity")}
                  style={{
                    padding: "14px 20px",
                    borderRadius: "14px",
                    border: "1px solid #86efac",
                    backgroundColor: "#f0fdf4",
                    color: "#166534",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  Hospital &amp; Clinic Charity Care
                </button>

                <button
                  type="button"
                  onClick={() => setView("alternatives")}
                  style={{
                    padding: "14px 20px",
                    borderRadius: "14px",
                    border: "1px solid #d1dbd5",
                    backgroundColor: "#ffffff",
                    color: "#1c2421",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  Find Medicine Alternatives
                </button>

                <button
                  type="button"
                  onClick={() => setView("pharmacy")}
                  style={{
                    padding: "14px 20px",
                    borderRadius: "14px",
                    border: "1px solid #d1dbd5",
                    backgroundColor: "#ffffff",
                    color: "#1c2421",
                    fontSize: "14px",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  Nearest Pharmacy by ZIP
                </button>
              </div>
            </section>

            {/* Balanced 2x2 Feature Grid */}
            <section
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
                gap: "18px",
              }}
            >
              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #bbf7d0",
                  borderRadius: "22px",
                  padding: "24px",
                  display: "grid",
                  gap: "10px",
                }}
              >
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#15803d" }}>
                  01 • PRESCRIPTION SAVINGS &amp; AI COACH
                </div>
                <h2 style={{ fontSize: "20px", fontWeight: 700, margin: 0 }}>
                  Upload Rx &amp; Match Assistance
                </h2>
                <p style={{ fontSize: "14px", color: "#4b5852", margin: 0, lineHeight: 1.6 }}>
                  Calculate deterministic 2026 FPL savings, get AI cost-reduction steps,
                  and download a multi-page packet with a clinic attachment checklist.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setView("advocate");
                  }}
                  style={{
                    marginTop: "4px",
                    width: "fit-content",
                    background: "none",
                    border: "none",
                    padding: 0,
                    color: "#166534",
                    fontWeight: 600,
                    fontSize: "13px",
                    cursor: "pointer",
                    textDecoration: "underline",
                    fontFamily: "inherit",
                  }}
                >
                  Open Rx Savings Advocate →
                </button>
              </div>

              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #bbf7d0",
                  borderRadius: "22px",
                  padding: "24px",
                  display: "grid",
                  gap: "10px",
                }}
              >
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#15803d" }}>
                  02 • MEDICAL DEBT RELIEF
                </div>
                <h2 style={{ fontSize: "20px", fontWeight: 700, margin: 0 }}>
                  Hospital &amp; Clinic Charity Care
                </h2>
                <p style={{ fontSize: "14px", color: "#4b5852", margin: 0, lineHeight: 1.6 }}>
                  Check whether a hospital or clinic bill qualifies for 50%–100% IRS
                  501(r) financial assistance and copy an itemized audit request letter.
                </p>
                <button
                  type="button"
                  onClick={() => setView("charity")}
                  style={{
                    marginTop: "4px",
                    width: "fit-content",
                    background: "none",
                    border: "none",
                    padding: 0,
                    color: "#166534",
                    fontWeight: 600,
                    fontSize: "13px",
                    cursor: "pointer",
                    textDecoration: "underline",
                    fontFamily: "inherit",
                  }}
                >
                  Screen a Medical Bill →
                </button>
              </div>

              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #bbf7d0",
                  borderRadius: "22px",
                  padding: "24px",
                  display: "grid",
                  gap: "10px",
                }}
              >
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#15803d" }}>
                  03 • ALTERNATIVES &amp; DOCTOR NOTE
                </div>
                <h2 style={{ fontSize: "20px", fontWeight: 700, margin: 0 }}>
                  Compare Options &amp; Ask Your Doctor
                </h2>
                <p style={{ fontSize: "14px", color: "#4b5852", margin: 0, lineHeight: 1.6 }}>
                  Search live RxNorm &amp; openFDA options and build a polite,
                  one-click &ldquo;Ask Your Doctor&rdquo; checklist for your next visit.
                </p>
                <button
                  type="button"
                  onClick={() => setView("alternatives")}
                  style={{
                    marginTop: "4px",
                    width: "fit-content",
                    background: "none",
                    border: "none",
                    padding: 0,
                    color: "#166534",
                    fontWeight: 600,
                    fontSize: "13px",
                    cursor: "pointer",
                    textDecoration: "underline",
                    fontFamily: "inherit",
                  }}
                >
                  Explore Alternatives →
                </button>
              </div>

              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #bbf7d0",
                  borderRadius: "22px",
                  padding: "24px",
                  display: "grid",
                  gap: "10px",
                }}
              >
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#15803d" }}>
                  04 • OUR MISSION &amp; FOUNDER STORY
                </div>
                <h2 style={{ fontSize: "20px", fontWeight: 700, margin: 0 }}>
                  Why Yohanna Velasquez Built Salus
                </h2>
                <p style={{ fontSize: "14px", color: "#4b5852", margin: 0, lineHeight: 1.6 }}>
                  Learn how Salus helps low-income families and uninsured patients
                  unlock hidden aid with zero stored personal health data.
                </p>
                <button
                  type="button"
                  onClick={() => setView("mission")}
                  style={{
                    marginTop: "4px",
                    width: "fit-content",
                    background: "none",
                    border: "none",
                    padding: 0,
                    color: "#166534",
                    fontWeight: 600,
                    fontSize: "13px",
                    cursor: "pointer",
                    textDecoration: "underline",
                    fontFamily: "inherit",
                  }}
                >
                  Read Our Mission →
                </button>
              </div>
            </section>

            {/* Demo Video Section */}
            <section
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #bbf7d0",
                borderRadius: "24px",
                padding: "28px",
                boxShadow: "0 10px 28px rgba(21, 128, 61, 0.05)",
                display: "grid",
                gap: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <h2
                  style={{
                    fontSize: "22px",
                    fontWeight: 700,
                    margin: 0,
                    color: "#14261c",
                  }}
                >
                  Demo Video
                </h2>
                <a
                  href="https://youtu.be/Ez80bCFgYSs"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: "10px 16px",
                    borderRadius: "12px",
                    border: "1px solid #86efac",
                    backgroundColor: "#f0fdf4",
                    color: "#166534",
                    fontSize: "13px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  Open Demo Video in New Tab ↗
                </a>
              </div>

              <div
                style={{
                  position: "relative",
                  width: "100%",
                  paddingTop: "56.25%",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #d1fae5",
                  backgroundColor: "#f0fdf4",
                }}
              >
                <iframe
                  src="https://www.youtube.com/embed/Ez80bCFgYSs"
                  title="Salus Demo Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    border: "none",
                  }}
                />
              </div>
            </section>
          </div>
        )}

        {/* VIEW 2: UPLOAD PRESCRIPTION, AI COACH & CLINIC CHECKLIST */}
        {view === "advocate" && (
          <div style={{ display: "grid", gap: "20px" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <button
                type="button"
                onClick={() => setView("home")}
                style={{
                  background: "none",
                  border: "none",
                  padding: 0,
                  color: "#4b5852",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                ← Back to Salus Home
              </button>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {STEPS.map((item) => {
                  const active = step === item.num;
                  return (
                    <span
                      key={item.num}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "999px",
                        fontSize: "12px",
                        fontWeight: active ? 700 : 500,
                        backgroundColor: active ? "#15803d" : "#ffffff",
                        color: active ? "#ffffff" : "#4b5852",
                        border: "1px solid #bbf7d0",
                      }}
                    >
                      {item.num}. {item.label}
                    </span>
                  );
                })}
              </div>
            </div>

            {step === 1 && (
              <form
                onSubmit={handleContinueToStep2}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #bbf7d0",
                  borderRadius: "24px",
                  padding: "28px",
                  display: "grid",
                  gap: "20px",
                }}
              >
                <div
                  style={{
                    border: "1.5px dashed #4ade80",
                    backgroundColor: "#f0fdf4",
                    borderRadius: "18px",
                    padding: "20px",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "14px",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "14px", color: "#14532d" }}>
                      Upload Prescription File or Photo (Ephemeral Browser Memory)
                    </div>
                    <p style={{ fontSize: "12px", color: "#4b5852", margin: "4px 0 0" }}>
                      {uploadedFileName
                        ? `Selected in browser memory: ${uploadedFileName} — verify & edit your prescription fields below.`
                        : "Files stay strictly in your browser session (never saved to a server). You can also load a demo profile."}
                    </p>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    <label
                      style={{
                        padding: "9px 15px",
                        borderRadius: "12px",
                        backgroundColor: "#15803d",
                        color: "#ffffff",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Choose Rx File
                      <input
                        type="file"
                        accept=".pdf,image/*"
                        onChange={handlePrescriptionUpload}
                        style={{ display: "none" }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => applyDemoPersona("chronicCare")}
                      style={{
                        padding: "9px 13px",
                        borderRadius: "12px",
                        border: "1px solid #86efac",
                        backgroundColor: "#ffffff",
                        color: "#166534",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      Demo: Chronic Care
                    </button>
                    <button
                      type="button"
                      onClick={() => applyDemoPersona("underinsuredFamily")}
                      style={{
                        padding: "9px 13px",
                        borderRadius: "12px",
                        border: "1px solid #86efac",
                        backgroundColor: "#ffffff",
                        color: "#166534",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      Demo: Family
                    </button>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                    gap: "14px",
                  }}
                >
                  <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                    Household Size
                    <input
                      type="number"
                      min={1}
                      max={12}
                      value={intake.householdSize}
                      onChange={(e) =>
                        setIntake({
                          ...intake,
                          householdSize: Math.max(1, Number(e.target.value) || 1),
                        })
                      }
                      style={{
                        padding: "10px 12px",
                        borderRadius: "10px",
                        border: "1px solid #cbd5e1",
                        fontFamily: "inherit",
                      }}
                    />
                  </label>

                  <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                    Annual Household Income ($)
                    <input
                      type="number"
                      min={0}
                      step={500}
                      value={intake.annualHouseholdIncome}
                      onChange={(e) =>
                        setIntake({
                          ...intake,
                          annualHouseholdIncome: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      style={{
                        padding: "10px 12px",
                        borderRadius: "10px",
                        border: "1px solid #cbd5e1",
                        fontFamily: "inherit",
                      }}
                    />
                  </label>

                  <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                    Formulary Tier
                    <select
                      value={intake.formularyTier}
                      onChange={(e) =>
                        setIntake({
                          ...intake,
                          formularyTier: e.target.value as SalusIntake["formularyTier"],
                        })
                      }
                      style={{
                        padding: "10px 12px",
                        borderRadius: "10px",
                        border: "1px solid #cbd5e1",
                        fontFamily: "inherit",
                        backgroundColor: "#ffffff",
                      }}
                    >
                      <option value="Uninsured / Cash">Uninsured / Cash</option>
                      <option value="Tier 1 Generic">Tier 1 Generic</option>
                      <option value="Tier 2 Preferred Brand">Tier 2 Preferred Brand</option>
                      <option value="Tier 3 Non-Preferred">Tier 3 Non-Preferred</option>
                    </select>
                  </label>
                </div>

                <div style={{ display: "grid", gap: "12px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong style={{ fontSize: "14px", color: "#14261c" }}>Medications</strong>
                    <button
                      type="button"
                      onClick={addMedication}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "10px",
                        border: "1px solid #86efac",
                        backgroundColor: "#f0fdf4",
                        color: "#166534",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      + Add Medication
                    </button>
                  </div>

                  {intake.medications.map((med, idx) => (
                    <div
                      key={med.id}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr)) auto",
                        gap: "10px",
                        alignItems: "center",
                        padding: "12px",
                        borderRadius: "14px",
                        border: "1px solid #e2e8f0",
                        backgroundColor: "#fafdfb",
                      }}
                    >
                      <input
                        type="text"
                        placeholder="Medication name"
                        value={med.name}
                        onChange={(e) => updateMedication(idx, { name: e.target.value })}
                        style={{
                          padding: "9px 11px",
                          borderRadius: "9px",
                          border: "1px solid #cbd5e1",
                          fontFamily: "inherit",
                        }}
                      />
                      <input
                        type="text"
                        placeholder="Dosage (e.g. 10mg)"
                        value={med.dosage}
                        onChange={(e) => updateMedication(idx, { dosage: e.target.value })}
                        style={{
                          padding: "9px 11px",
                          borderRadius: "9px",
                          border: "1px solid #cbd5e1",
                          fontFamily: "inherit",
                        }}
                      />
                      <input
                        type="number"
                        min={0}
                        placeholder="Monthly retail $"
                        value={med.monthlyRetailCost}
                        onChange={(e) =>
                          updateMedication(idx, {
                            monthlyRetailCost: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        style={{
                          padding: "9px 11px",
                          borderRadius: "9px",
                          border: "1px solid #cbd5e1",
                          fontFamily: "inherit",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => removeMedication(idx)}
                        disabled={intake.medications.length <= 1}
                        style={{
                          padding: "9px 12px",
                          borderRadius: "9px",
                          border: "1px solid #e2e8f0",
                          backgroundColor: "#ffffff",
                          color: "#4b5852",
                          cursor: intake.medications.length <= 1 ? "not-allowed" : "pointer",
                          fontFamily: "inherit",
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                {validationError && (
                  <div style={{ color: "#b91c1c", fontSize: "13px", fontWeight: 600 }}>
                    {validationError}
                  </div>
                )}

                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="submit"
                    style={{
                      padding: "12px 22px",
                      borderRadius: "12px",
                      border: "none",
                      backgroundColor: "#15803d",
                      color: "#ffffff",
                      fontSize: "14px",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    Calculate Savings &amp; AI Coach →
                  </button>
                </div>
              </form>
            )}

            {step === 2 && (
              <section
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #bbf7d0",
                  borderRadius: "24px",
                  padding: "28px",
                  display: "grid",
                  gap: "18px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: 700, color: "#15803d" }}>
                      2026 FPL STANDING: {summary.fplPercent}% FPL
                    </div>
                    <h2 style={{ fontSize: "22px", fontWeight: 700, margin: "4px 0 0" }}>
                      Matched Assistance &amp; Cost-Savings Strategy
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    style={{
                      padding: "8px 14px",
                      borderRadius: "10px",
                      border: "1px solid #cbd5e1",
                      backgroundColor: "#ffffff",
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    ← Edit Intake
                  </button>
                </div>

                {summary.matches.map((m, i) => (
                  <div
                    key={`${m.medicationName}-${i}`}
                    onClick={() => setSelectedMatchIndex(i)}
                    style={{
                      padding: "16px",
                      borderRadius: "16px",
                      border:
                        selectedMatchIndex === i ? "2px solid #15803d" : "1px solid #dcfce7",
                      backgroundColor: selectedMatchIndex === i ? "#f0fdf4" : "#ffffff",
                      cursor: "pointer",
                      display: "grid",
                      gap: "6px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                      <strong>
                        {m.medicationName} — {m.programName}
                      </strong>
                      <span style={{ fontWeight: 700, color: "#15803d" }}>
                        Est. Save ${m.estimatedMonthlySavings}/mo
                      </span>
                    </div>
                    <div style={{ fontSize: "13px", color: "#4b5852" }}>{m.plainLanguageSummary}</div>
                  </div>
                ))}

                <div
                  style={{
                    padding: "18px",
                    borderRadius: "16px",
                    backgroundColor: "#f7fbf9",
                    border: "1px solid #bbf7d0",
                    display: "grid",
                    gap: "8px",
                  }}
                >
                  <strong style={{ fontSize: "14px", color: "#14532d" }}>
                    AI Cost-Savings Coach
                  </strong>
                  {isLoadingAiCoach ? (
                    <div style={{ fontSize: "13px", color: "#4b5852" }}>
                      Generating savings action steps...
                    </div>
                  ) : aiCoach ? (
                    <>
                      <div style={{ fontWeight: 600, fontSize: "14px" }}>{aiCoach.headline}</div>
                      <ul
                        style={{
                          margin: 0,
                          paddingLeft: "20px",
                          fontSize: "13px",
                          display: "grid",
                          gap: "4px",
                        }}
                      >
                        {aiCoach.actionSteps.map((s, idx) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    style={{
                      padding: "12px 22px",
                      borderRadius: "12px",
                      border: "none",
                      backgroundColor: "#15803d",
                      color: "#ffffff",
                      fontSize: "14px",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    Continue to Clinic Checklist →
                  </button>
                </div>
              </section>
            )}

            {step === 3 && (
              <section
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #bbf7d0",
                  borderRadius: "24px",
                  padding: "28px",
                  display: "grid",
                  gap: "18px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h2 style={{ fontSize: "22px", fontWeight: 700, margin: 0 }}>
                    Draft Packet &amp; Clinic Attachment Checklist
                  </h2>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px" }}>
                    <input
                      type="checkbox"
                      checked={clinicMode}
                      onChange={(e) => setClinicMode(e.target.checked)}
                    />
                    Clinic Navigator Mode
                  </label>
                </div>

                <div style={{ display: "grid", gap: "10px" }}>
                  {CLINIC_CHECKLIST_ITEMS.map((item) => (
                    <label
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        padding: "12px 14px",
                        borderRadius: "12px",
                        border: "1px solid #e2e8f0",
                        fontSize: "13.5px",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(checkedAttachments[item])}
                        onChange={(e) =>
                          setCheckedAttachments((prev) => ({
                            ...prev,
                            [item]: e.target.checked,
                          }))
                        }
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    style={{
                      padding: "10px 16px",
                      borderRadius: "10px",
                      border: "1px solid #cbd5e1",
                      backgroundColor: "#ffffff",
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    style={{
                      padding: "12px 22px",
                      borderRadius: "12px",
                      border: "none",
                      backgroundColor: "#15803d",
                      color: "#ffffff",
                      fontSize: "14px",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    Review &amp; Export PDF →
                  </button>
                </div>
              </section>
            )}

            {step === 4 && (
              <section
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #bbf7d0",
                  borderRadius: "24px",
                  padding: "28px",
                  display: "grid",
                  gap: "18px",
                }}
              >
                <h2 style={{ fontSize: "22px", fontWeight: 700, margin: 0 }}>
                  Human Review &amp; PDF Export
                </h2>

                <label
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    padding: "14px",
                    borderRadius: "14px",
                    backgroundColor: "#f0fdf4",
                    border: "1px solid #86efac",
                    fontSize: "13.5px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={humanConfirmed}
                    onChange={(e) => setHumanConfirmed(e.target.checked)}
                  />
                  <span>
                    I confirm a patient, navigator, or clinician has reviewed this packet and
                    that no medical diagnosis or dosing decision is being auto-submitted.
                  </span>
                </label>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    style={{
                      padding: "10px 16px",
                      borderRadius: "10px",
                      border: "1px solid #cbd5e1",
                      backgroundColor: "#ffffff",
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    ← Back
                  </button>

                  <button
                    type="button"
                    disabled={!humanConfirmed || isExporting}
                    onClick={handleDownloadPdf}
                    style={{
                      padding: "12px 22px",
                      borderRadius: "12px",
                      border: "none",
                      backgroundColor: humanConfirmed ? "#15803d" : "#94a3b8",
                      color: "#ffffff",
                      fontSize: "14px",
                      fontWeight: 600,
                      cursor: humanConfirmed ? "pointer" : "not-allowed",
                      fontFamily: "inherit",
                    }}
                  >
                    {isExporting ? "Generating PDF..." : "Download Review Packet PDF"}
                  </button>
                </div>
              </section>
            )}
          </div>
        )}

        {/* VIEW 3: HOSPITAL & CLINIC CHARITY CARE */}
        {view === "charity" && (
          <section
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #bbf7d0",
              borderRadius: "24px",
              padding: "32px",
              display: "grid",
              gap: "20px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: "26px", fontWeight: 700, margin: 0, color: "#14261c" }}>
                Hospital &amp; Clinic Charity Care Screener
              </h2>
              <button
                type="button"
                onClick={() => setView("home")}
                style={{
                  background: "none",
                  border: "none",
                  textDecoration: "underline",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontFamily: "inherit",
                }}
              >
                ← Home
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                gap: "14px",
              }}
            >
              <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                Hospital or Clinic Name
                <input
                  type="text"
                  placeholder="e.g., Community Regional Hospital"
                  value={facilityName}
                  onChange={(e) => setFacilityName(e.target.value)}
                  style={{
                    padding: "10px 12px",
                    borderRadius: "10px",
                    border: "1px solid #cbd5e1",
                    fontFamily: "inherit",
                  }}
                />
              </label>

              <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                Facility Type
                <select
                  value={facilityType}
                  onChange={(e) =>
                    setFacilityType(
                      e.target.value as
                        | "Nonprofit Hospital"
                        | "Community / County Clinic"
                        | "Private / Urgent Care"
                    )
                  }
                  style={{
                    padding: "10px 12px",
                    borderRadius: "10px",
                    border: "1px solid #cbd5e1",
                    backgroundColor: "#ffffff",
                    fontFamily: "inherit",
                  }}
                >
                  <option value="Nonprofit Hospital">Nonprofit Hospital</option>
                  <option value="Community / County Clinic">Community / County Clinic</option>
                  <option value="Private / Urgent Care">Private / Urgent Care</option>
                </select>
              </label>

              <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                Bill Amount ($)
                <input
                  type="number"
                  min={0}
                  value={billAmount}
                  onChange={(e) => setBillAmount(Math.max(0, Number(e.target.value) || 0))}
                  style={{
                    padding: "10px 12px",
                    borderRadius: "10px",
                    border: "1px solid #cbd5e1",
                    fontFamily: "inherit",
                  }}
                />
              </label>

              <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                Annual Income ($)
                <input
                  type="number"
                  min={0}
                  value={charityIncome}
                  onChange={(e) => setCharityIncome(Math.max(0, Number(e.target.value) || 0))}
                  style={{
                    padding: "10px 12px",
                    borderRadius: "10px",
                    border: "1px solid #cbd5e1",
                    fontFamily: "inherit",
                  }}
                />
              </label>

              <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                Household Size
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={charityHouseholdSize}
                  onChange={(e) =>
                    setCharityHouseholdSize(Math.max(1, Number(e.target.value) || 1))
                  }
                  style={{
                    padding: "10px 12px",
                    borderRadius: "10px",
                    border: "1px solid #cbd5e1",
                    fontFamily: "inherit",
                  }}
                />
              </label>
            </div>

            <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13.5px" }}>
              <input
                type="checkbox"
                checked={charityUninsured}
                onChange={(e) => setCharityUninsured(e.target.checked)}
              />
              Uninsured or facing high out-of-pocket medical balance
            </label>

            <div
              style={{
                padding: "18px",
                borderRadius: "16px",
                backgroundColor: "#f0fdf4",
                border: "1px solid #86efac",
                display: "grid",
                gap: "6px",
              }}
            >
              <strong style={{ fontSize: "15px", color: "#14532d" }}>
                {charityAssessment.tierLabel} ({charityAssessment.fplPercent}% FPL)
              </strong>
              <div style={{ fontSize: "14px", color: "#1c2421" }}>
                Estimated Potential Reduction: ${charityAssessment.estimatedBillReduction.toLocaleString()} •
                Estimated Remaining Balance: ${charityAssessment.estimatedRemainingBalance.toLocaleString()}
              </div>
              <div style={{ fontSize: "13px", color: "#4b5852" }}>{charityAssessment.plainLanguageGuidance}</div>
            </div>

            <div style={{ display: "grid", gap: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ fontSize: "14px" }}>Itemized Bill &amp; Charity Care Request Letter</strong>
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(charityLetterText);
                    setCopiedCharityLetter(true);
                  }}
                  style={{
                    padding: "7px 14px",
                    borderRadius: "10px",
                    border: "1px solid #15803d",
                    backgroundColor: "#ffffff",
                    color: "#15803d",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  {copiedCharityLetter ? "Copied Letter!" : "Copy Letter"}
                </button>
              </div>
              <textarea
                readOnly
                rows={10}
                value={charityLetterText}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "14px",
                  borderRadius: "12px",
                  border: "1px solid #cbd5e1",
                  fontSize: "13px",
                  lineHeight: 1.55,
                  fontFamily: "inherit",
                }}
              />
            </div>
          </section>
        )}

        {/* VIEW 4: FIND MEDICINE ALTERNATIVES */}
        {view === "alternatives" && (
          <section
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #bbf7d0",
              borderRadius: "24px",
              padding: "32px",
              display: "grid",
              gap: "20px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: "26px", fontWeight: 700, margin: 0, color: "#14261c" }}>
                Medicine Alternatives &amp; &ldquo;Ask Your Doctor&rdquo; Note
              </h2>
              <button
                type="button"
                onClick={() => setView("home")}
                style={{
                  background: "none",
                  border: "none",
                  textDecoration: "underline",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontFamily: "inherit",
                }}
              >
                ← Home
              </button>
            </div>

            <div style={{ position: "relative" }}>
              <input
                type="text"
                placeholder="Search medication or ingredient (e.g., Lipitor, Eliquis, Metformin)..."
                value={altSearch}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                onChange={(e) => setAltSearch(e.target.value)}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "12px 14px",
                  borderRadius: "12px",
                  border: "1px solid #cbd5e1",
                  fontSize: "14px",
                  fontFamily: "inherit",
                }}
              />
              {showSuggestions && liveSuggestions.length > 0 && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    right: 0,
                    zIndex: 5,
                    backgroundColor: "#ffffff",
                    border: "1px solid #cbd5e1",
                    borderRadius: "12px",
                    marginTop: "4px",
                    padding: "6px",
                    boxShadow: "0 10px 24px rgba(0,0,0,0.08)",
                  }}
                >
                  {liveSuggestions.map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onMouseDown={() => {
                        setAltSearch(sug);
                        setShowSuggestions(false);
                      }}
                      style={{
                        display: "block",
                        width: "100%",
                        textAlign: "left",
                        padding: "8px 10px",
                        border: "none",
                        background: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontSize: "13px",
                        fontFamily: "inherit",
                      }}
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {isSearchingMeds && (
              <div style={{ fontSize: "12.5px", color: "#4b5852" }}>
                Checking RxNorm &amp; FDA directory...
              </div>
            )}

            <div style={{ display: "grid", gap: "12px" }}>
              {liveAlternatives.map((item, idx) => {
                const selected = doctorNoteItems.some(
                  (x) =>
                    x.brandOrTarget === item.brandOrTarget &&
                    x.genericOrAlternative === item.genericOrAlternative
                );
                return (
                  <div
                    key={`${item.brandOrTarget}-${idx}`}
                    style={{
                      padding: "16px",
                      borderRadius: "16px",
                      border: "1px solid #dcfce7",
                      backgroundColor: "#fafdfb",
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <div style={{ display: "grid", gap: "4px", maxWidth: "700px" }}>
                      <strong>
                        {item.brandOrTarget} → {item.genericOrAlternative}
                      </strong>
                      <span style={{ fontSize: "13px", color: "#15803d", fontWeight: 600 }}>
                        Typical Retail: ~${item.typicalRetailMonthly}/mo • Est. Discount: ~$
                        {item.estimatedDiscountMonthly}/mo
                      </span>
                      <span style={{ fontSize: "12.5px", color: "#4b5852" }}>
                        {item.formularyNote}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleDoctorNoteItem(item)}
                      style={{
                        padding: "9px 14px",
                        borderRadius: "10px",
                        border: selected ? "1px solid #15803d" : "1px solid #86efac",
                        backgroundColor: selected ? "#15803d" : "#ffffff",
                        color: selected ? "#ffffff" : "#166534",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      {selected ? "Added to Doctor Note ✓" : "+ Add to Doctor Note"}
                    </button>
                  </div>
                );
              })}
            </div>

            {doctorNoteItems.length > 0 && (
              <div
                style={{
                  padding: "18px",
                  borderRadius: "16px",
                  border: "1px solid #86efac",
                  backgroundColor: "#f0fdf4",
                  display: "grid",
                  gap: "10px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: "14px", color: "#14532d" }}>
                    Ask Your Doctor Discussion Note
                  </strong>
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard.writeText(formattedDoctorNote);
                      setCopiedDoctorNote(true);
                    }}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "9px",
                      border: "1px solid #15803d",
                      backgroundColor: "#ffffff",
                      color: "#15803d",
                      fontSize: "12px",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    {copiedDoctorNote ? "Copied!" : "Copy Doctor Note"}
                  </button>
                </div>
                <textarea
                  readOnly
                  rows={6}
                  value={formattedDoctorNote}
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "1px solid #bbf7d0",
                    backgroundColor: "#ffffff",
                    fontSize: "13px",
                    fontFamily: "inherit",
                  }}
                />
              </div>
            )}
          </section>
        )}

        {/* VIEW 5: NEAREST PHARMACY BY ZIP */}
        {view === "pharmacy" && (
          <section
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #bbf7d0",
              borderRadius: "24px",
              padding: "32px",
              display: "grid",
              gap: "20px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: "26px", fontWeight: 700, margin: 0, color: "#14261c" }}>
                Nearest Pharmacy Locator
              </h2>
              <button
                type="button"
                onClick={() => setView("home")}
                style={{
                  background: "none",
                  border: "none",
                  textDecoration: "underline",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontFamily: "inherit",
                }}
              >
                ← Home
              </button>
            </div>

            <form
              onSubmit={handleZipSearch}
              style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}
            >
              <input
                type="text"
                maxLength={5}
                placeholder="Enter 5-digit U.S. ZIP (e.g., 79928)"
                value={zipInput}
                onChange={(e) => setZipInput(e.target.value)}
                style={{
                  padding: "11px 14px",
                  borderRadius: "12px",
                  border: "1px solid #cbd5e1",
                  fontSize: "14px",
                  width: "240px",
                  fontFamily: "inherit",
                }}
              />
              <button
                type="submit"
                disabled={isSearchingPharmacies}
                style={{
                  padding: "11px 20px",
                  borderRadius: "12px",
                  border: "none",
                  backgroundColor: "#15803d",
                  color: "#ffffff",
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                {isSearchingPharmacies ? "Searching..." : "Search Top 10 Pharmacies"}
              </button>
            </form>

            {pharmacyError && (
              <div style={{ color: "#b91c1c", fontSize: "13.5px", fontWeight: 600 }}>
                {pharmacyError}
              </div>
            )}

            {resolvedZip && (
              <div style={{ fontSize: "13.5px", color: "#14532d", fontWeight: 600 }}>
                Showing results near {cityState} ({resolvedZip})
              </div>
            )}

            <div style={{ display: "grid", gap: "12px" }}>
              {pharmacies.map((p, idx) => (
                <div
                  key={p.id}
                  style={{
                    padding: "16px",
                    borderRadius: "16px",
                    border: "1px solid #dcfce7",
                    backgroundColor: "#fafdfb",
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div style={{ display: "grid", gap: "4px" }}>
                    <strong>
                      #{idx + 1} {p.name}
                    </strong>
                    <span style={{ fontSize: "12.5px", color: "#15803d", fontWeight: 600 }}>
                      {p.category} • {p.distanceMiles}
                    </span>
                    <span style={{ fontSize: "13px", color: "#3f4a45" }}>
                      {p.address} • {p.hours}
                    </span>
                    <span style={{ fontSize: "12.5px", color: "#4b5852" }}>{p.programNotes}</span>
                  </div>
                  <a
                    href={p.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      padding: "8px 14px",
                      borderRadius: "10px",
                      border: "1px solid #86efac",
                      backgroundColor: "#ffffff",
                      color: "#166534",
                      fontSize: "12.5px",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    Open in Google Maps ↗
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* VIEW 6: OUR MISSION & FOUNDER STORY */}
        {view === "mission" && (
          <section
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #bbf7d0",
              borderRadius: "24px",
              padding: "36px",
              display: "grid",
              gap: "22px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  backgroundColor: "#dcfce7",
                  color: "#166534",
                  fontSize: "12px",
                  fontWeight: 700,
                  padding: "6px 14px",
                  borderRadius: "999px",
                }}
              >
                OUR MISSION &amp; FOUNDER NOTE
              </span>
              <button
                type="button"
                onClick={() => setView("home")}
                style={{
                  background: "none",
                  border: "none",
                  textDecoration: "underline",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontFamily: "inherit",
                }}
              >
                ← Home
              </button>
            </div>

            <h2 style={{ fontSize: "30px", fontWeight: 700, margin: 0, color: "#14261c" }}>
              Salus, An AI advocate that eliminates medical debt and delivers instant
              savings.
            </h2>

            <p style={{ fontSize: "15px", lineHeight: 1.7, color: "#3f4a45", margin: 0 }}>
              Too many families walk away from the pharmacy counter empty-handed or delay
              hospital care because financial aid programs, copay cards, and charity care
              policies are buried in confusing paperwork. Salus translates complex
              eligibility rules into clear, immediate action steps without storing
              sensitive medical records.
            </p>

            <div
              style={{
                borderRadius: "18px",
                border: "1px solid #86efac",
                backgroundColor: "#f0fdf4",
                padding: "22px",
                display: "grid",
                gap: "8px",
              }}
            >
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#15803d" }}>
                FOUNDER NOTE
              </div>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#14261c" }}>
                Founded by Yohanna Velasquez
              </div>
              <p style={{ fontSize: "14px", lineHeight: 1.65, color: "#3f4a45", margin: 0 }}>
                Yohanna Velasquez created Salus with a clear goal: to build an accessible
                tool that delivers real medical and prescription savings—especially for
                low-income families and individuals who fall through the cracks without
                traditional aid.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "14px",
              }}
            >
              <div
                style={{
                  padding: "16px",
                  borderRadius: "14px",
                  border: "1px solid #bbf7d0",
                  backgroundColor: "#f7fbf9",
                }}
              >
                <strong style={{ fontSize: "14px", color: "#14532d" }}>1. Zero PHI Stored</strong>
                <p style={{ fontSize: "13px", color: "#4b5852", margin: "6px 0 0", lineHeight: 1.5 }}>
                  Uploads and patient inputs stay strictly in your browser session and are
                  never saved to an external database.
                </p>
              </div>
              <div
                style={{
                  padding: "16px",
                  borderRadius: "14px",
                  border: "1px solid #bbf7d0",
                  backgroundColor: "#f7fbf9",
                }}
              >
                <strong style={{ fontSize: "14px", color: "#14532d" }}>
                  2. Deterministic 2026 Math
                </strong>
                <p style={{ fontSize: "13px", color: "#4b5852", margin: "6px 0 0", lineHeight: 1.5 }}>
                  Federal Poverty Level percentages and savings estimates are calculated
                  by verified formulas—never guessed by AI.
                </p>
              </div>
              <div
                style={{
                  padding: "16px",
                  borderRadius: "14px",
                  border: "1px solid #bbf7d0",
                  backgroundColor: "#f7fbf9",
                }}
              >
                <strong style={{ fontSize: "14px", color: "#14532d" }}>
                  3. Human-in-the-Loop
                </strong>
                <p style={{ fontSize: "13px", color: "#4b5852", margin: "6px 0 0", lineHeight: 1.5 }}>
                  Salus never fabricates diagnosis codes or auto-submits forms; patients
                  and clinicians review every packet before filing.
                </p>
              </div>
            </div>

            <div
              style={{
                borderRadius: "18px",
                border: "1px solid #bbf7d0",
                backgroundColor: "#f7fbf9",
                padding: "22px",
                display: "grid",
                gap: "12px",
              }}
            >
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#15803d" }}>
                SUSTAINABILITY &amp; BUSINESS MODEL
              </div>
              <h3 style={{ fontSize: "19px", fontWeight: 700, margin: 0, color: "#14261c" }}>
                How Salus Stays Free for Patients &amp; Financially Sustainable
              </h3>
              <p style={{ fontSize: "14px", lineHeight: 1.65, color: "#3f4a45", margin: 0 }}>
                Salus is structured so low-income families and uninsured patients never pay
                upfront to find prescription savings or screen hospital bills, while
                funding operations responsibly:
              </p>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: "20px",
                  display: "grid",
                  gap: "8px",
                  fontSize: "13.5px",
                  lineHeight: 1.6,
                  color: "#1c2421",
                }}
              >
                <li>
                  <strong>Free for Patients &amp; Low-Income Households:</strong> Savings
                  matching, 2026 FPL screening, hospital charity care templates, medicine
                  alternative lookups, and pharmacy locators are free for individual users.
                </li>
                <li>
                  <strong>Community Clinic &amp; Navigator Subscriptions:</strong> Clinics,
                  care navigators, and organizations can pay for workflow tools that
                  speed up packet preparation and attachment tracking—without storing PHI
                  on Salus servers.
                </li>
                <li>
                  <strong>Transparent Advocacy &amp; Ethical Partnerships:</strong> Any
                  optional medical-bill advocacy fees or program partnerships are clearly
                  disclosed upfront, compliant with applicable rules, and never built on
                  selling user or health data.
                </li>
              </ul>
            </div>
          </section>
        )}
      </main>

      <footer
        style={{
          borderTop: "1px solid #a7f3d0",
          backgroundColor: "#ffffff",
          padding: "18px 24px",
          fontSize: "12.5px",
          color: "#4b5852",
        }}
      >
        <div
          style={{
            maxWidth: "1080px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span>Salus • Ephemeral &amp; HIPAA-Safe Healthcare Savings Advocate.</span>
          <span>
            Built with assistance from <strong>Google Gemini</strong> to generate this site.
          </span>
        </div>
      </footer>
    </div>
  );
}
