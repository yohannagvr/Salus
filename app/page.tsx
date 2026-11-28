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

type ActiveView = "home" | "advocate" | "alternatives" | "pharmacy";

const STEPS = [
  { num: 1, label: "Intake & Upload" },
  { num: 2, label: "Instant Savings" },
  { num: 3, label: "Draft Packet" },
  { num: 4, label: "Review & Export" },
] as const;

export default function SalusHomePage() {
  const [view, setView] = useState<ActiveView>("home");
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [intake, setIntake] = useState<SalusIntake>(DEMO_PERSONAS.chronicCare);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [selectedMatchIndex, setSelectedMatchIndex] = useState<number>(0);
  const [humanConfirmed, setHumanConfirmed] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  // Live Alternatives state (RxNorm + openFDA)
  const [altSearch, setAltSearch] = useState<string>("");
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
  const [liveSuggestions, setLiveSuggestions] = useState<string[]>([]);
  const [liveAlternatives, setLiveAlternatives] = useState<MedicationAlternative[]>(
    MEDICATION_ALTERNATIVES
  );
  const [isSearchingMeds, setIsSearchingMeds] = useState<boolean>(false);

  // Real ZIP Pharmacy Finder state (Zippopotam.us + OpenStreetMap Overpass)
  const [zipInput, setZipInput] = useState<string>("");
  const [resolvedZip, setResolvedZip] = useState<string>("");
  const [cityState, setCityState] = useState<string>("");
  const [pharmacies, setPharmacies] = useState<PharmacyLocation[]>([]);
  const [pharmacyError, setPharmacyError] = useState<string | null>(null);
  const [isSearchingPharmacies, setIsSearchingPharmacies] = useState<boolean>(false);

  const summary = useMemo(() => matchAssistancePrograms(intake), [intake]);
  const selectedMatch: SavingsMatch | undefined =
    summary.matches[selectedMatchIndex] ?? summary.matches[0];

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
        setPharmacyError(
          `No pharmacy entries returned near ZIP ${clean} — try another nearby ZIP code.`
        );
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

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top right, #d1fae5 0%, #f7fbf9 42%, #ffffff 100%)",
        color: "#1c2421",
        fontFamily: "inherit",
      }}
    >
      <header
        style={{
          borderBottom: "1px solid #a7f3d0",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(8px)",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div
          style={{
            maxWidth: "1040px",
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

          <nav style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {(
              [
                { id: "home", label: "Home" },
                { id: "advocate", label: "Upload Rx & Savings" },
                { id: "alternatives", label: "Find Alternatives" },
                { id: "pharmacy", label: "Nearest Pharmacy" },
              ] as const
            ).map((nav) => {
              const active = view === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => setView(nav.id)}
                  style={{
                    padding: "8px 15px",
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

      <main style={{ maxWidth: "1040px", margin: "0 auto", padding: "40px 24px 72px" }}>
        {view === "home" && (
          <div style={{ display: "grid", gap: "36px" }}>
            <section
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #bbf7d0",
                borderRadius: "28px",
                padding: "44px 36px",
                boxShadow: "0 12px 32px rgba(21, 128, 61, 0.06)",
                display: "grid",
                gap: "20px",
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
                  AI Healthcare Advocate • Human-Verified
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
                  fontSize: "clamp(30px, 4.6vw, 44px)",
                  fontWeight: 700,
                  lineHeight: 1.18,
                  letterSpacing: "-0.025em",
                  margin: 0,
                  maxWidth: "760px",
                  color: "#14261c",
                }}
              >
                Stop overpaying for prescriptions or drowning in insurance paperwork.
              </h1>

              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.65,
                  color: "#4b5852",
                  maxWidth: "680px",
                  margin: 0,
                }}
              >
                Salus helps patients, families, and community clinics check financial
                assistance eligibility, explore medication alternatives via RxNorm &amp;
                openFDA, find nearby pharmacies by ZIP code, and prepare draft appeal
                packets for clinician review.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "6px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setView("advocate");
                  }}
                  style={{
                    padding: "14px 24px",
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
                  onClick={() => setView("alternatives")}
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
                  Find Nearest Pharmacy by ZIP
                </button>
              </div>
            </section>

            <section
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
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
                  01 • INSTANT SAVINGS &amp; FORMS
                </div>
                <h2 style={{ fontSize: "20px", fontWeight: 700, margin: 0 }}>
                  Upload Rx &amp; Match Programs
                </h2>
                <p style={{ fontSize: "14px", color: "#4b5852", margin: 0, lineHeight: 1.6 }}>
                  Upload a prescription file or use a demo profile to estimate 2026
                  Federal Poverty Level savings and download a draft packet.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setView("advocate");
                  }}
                  style={{
                    marginTop: "6px",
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
                  Open Savings Advocate →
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
                  02 • LIVE RXNORM &amp; OPENFDA
                </div>
                <h2 style={{ fontSize: "20px", fontWeight: 700, margin: 0 }}>
                  Compare Medicine Alternatives
                </h2>
                <p style={{ fontSize: "14px", color: "#4b5852", margin: 0, lineHeight: 1.6 }}>
                  Type any medication name for live autocomplete suggestions and generic /
                  active-ingredient lookups.
                </p>
                <button
                  type="button"
                  onClick={() => setView("alternatives")}
                  style={{
                    marginTop: "6px",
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
                  Browse Alternatives →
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
                  03 • REAL ZIP PHARMACIES
                </div>
                <h2 style={{ fontSize: "20px", fontWeight: 700, margin: 0 }}>
                  Top 10 Pharmacies by ZIP
                </h2>
                <p style={{ fontSize: "14px", color: "#4b5852", margin: 0, lineHeight: 1.6 }}>
                  Enter a 5-digit ZIP code to find nearby pharmacies and open any
                  location directly in Google Maps.
                </p>
                <button
                  type="button"
                  onClick={() => setView("pharmacy")}
                  style={{
                    marginTop: "6px",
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
                  Search by ZIP Code →
                </button>
              </div>
            </section>
          </div>
        )}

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
              <section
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
                        ? `Selected in browser memory: ${uploadedFileName} — review & confirm the fields below.`
                        : "Files stay strictly in your browser session (never stored on a server). You can also load a demo profile."}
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
                      Demo: Jane Doe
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
                      Demo: Carlos Vega
                    </button>
                  </div>
                </div>

                <form onSubmit={handleContinueToStep2} style={{ display: "grid", gap: "16px" }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                      gap: "14px",
                    }}
                  >
                    <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                      Patient Name (Synthetic / Demo Label)
                      <input
                        type="text"
                        value={intake.patientFullName}
                        onChange={(e) => setIntake({ ...intake, patientFullName: e.target.value })}
                        style={{
                          padding: "10px 12px",
                          borderRadius: "12px",
                          border: "1px solid #cbd5d0",
                          fontFamily: "inherit",
                        }}
                      />
                    </label>

                    <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                      Date of Birth
                      <input
                        type="date"
                        value={intake.dateOfBirth}
                        onChange={(e) => setIntake({ ...intake, dateOfBirth: e.target.value })}
                        style={{
                          padding: "10px 12px",
                          borderRadius: "12px",
                          border: "1px solid #cbd5d0",
                          fontFamily: "inherit",
                        }}
                      />
                    </label>

                    <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                      Insurance Plan
                      <input
                        type="text"
                        value={intake.insurancePlan}
                        onChange={(e) => setIntake({ ...intake, insurancePlan: e.target.value })}
                        style={{
                          padding: "10px 12px",
                          borderRadius: "12px",
                          border: "1px solid #cbd5d0",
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
                          borderRadius: "12px",
                          border: "1px solid #cbd5d0",
                          fontFamily: "inherit",
                        }}
                      >
                        <option value="Tier 1 (Generic)">Tier 1 (Generic)</option>
                        <option value="Tier 2 (Preferred Brand)">Tier 2 (Preferred Brand)</option>
                        <option value="Tier 3 (Non-Preferred)">Tier 3 (Non-Preferred)</option>
                        <option value="Uninsured / High Deductible">Uninsured / High Deductible</option>
                      </select>
                    </label>

                    <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                      Annual Household Income ($)
                      <input
                        type="number"
                        min={0}
                        step={100}
                        value={intake.annualHouseholdIncome}
                        onChange={(e) =>
                          setIntake({ ...intake, annualHouseholdIncome: Number(e.target.value) })
                        }
                        style={{
                          padding: "10px 12px",
                          borderRadius: "12px",
                          border: "1px solid #cbd5d0",
                          fontFamily: "inherit",
                        }}
                      />
                    </label>

                    <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 600 }}>
                      Household Size
                      <input
                        type="number"
                        min={1}
                        max={15}
                        value={intake.householdSize}
                        onChange={(e) =>
                          setIntake({ ...intake, householdSize: Number(e.target.value) })
                        }
                        style={{
                          padding: "10px 12px",
                          borderRadius: "12px",
                          border: "1px solid #cbd5d0",
                          fontFamily: "inherit",
                        }}
                      />
                    </label>
                  </div>

                  <div style={{ display: "grid", gap: "10px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <strong style={{ fontSize: "13px" }}>
                        Prescriptions ({intake.medications.length})
                      </strong>
                      <button
                        type="button"
                        onClick={addMedication}
                        style={{
                          background: "none",
                          border: "none",
                          color: "#166534",
                          fontWeight: 600,
                          fontSize: "12px",
                          cursor: "pointer",
                          textDecoration: "underline",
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
                          border: "1px solid #bbf7d0",
                          backgroundColor: "#f7fbf9",
                          borderRadius: "14px",
                          padding: "14px",
                          display: "grid",
                          gap: "12px",
                        }}
                      >
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                            gap: "12px",
                          }}
                        >
                          <label style={{ display: "grid", gap: "5px", fontSize: "12px", fontWeight: 600 }}>
                            <span>Medication Name</span>
                            <input
                              type="text"
                              placeholder="e.g., Metformin or Dulaglutide"
                              value={med.name}
                              onChange={(e) => updateMedication(idx, { name: e.target.value })}
                              style={{
                                padding: "9px 11px",
                                borderRadius: "10px",
                                border: "1px solid #cbd5d0",
                                backgroundColor: "#ffffff",
                                fontFamily: "inherit",
                                fontSize: "13px",
                              }}
                            />
                            <span style={{ fontSize: "11px", fontWeight: 400, color: "#5f6f67" }}>
                              Brand or generic name on your label
                            </span>
                          </label>

                          <label style={{ display: "grid", gap: "5px", fontSize: "12px", fontWeight: 600 }}>
                            <span>Strength &amp; Tablets / Frequency</span>
                            <input
                              type="text"
                              placeholder="e.g., 500 mg, 2 tablets daily"
                              value={med.dosage}
                              onChange={(e) => updateMedication(idx, { dosage: e.target.value })}
                              style={{
                                padding: "9px 11px",
                                borderRadius: "10px",
                                border: "1px solid #cbd5d0",
                                backgroundColor: "#ffffff",
                                fontFamily: "inherit",
                                fontSize: "13px",
                              }}
                            />
                            <span style={{ fontSize: "11px", fontWeight: 400, color: "#5f6f67" }}>
                              Dose in mg/mcg and how often taken
                            </span>
                          </label>

                          <label style={{ display: "grid", gap: "5px", fontSize: "12px", fontWeight: 600 }}>
                            <span>Current Monthly Cost ($)</span>
                            <input
                              type="number"
                              min={0}
                              step="0.01"
                              placeholder="e.g., 340"
                              value={med.monthlyRetailCost}
                              onChange={(e) =>
                                updateMedication(idx, { monthlyRetailCost: Number(e.target.value) })
                              }
                              style={{
                                padding: "9px 11px",
                                borderRadius: "10px",
                                border: "1px solid #cbd5d0",
                                backgroundColor: "#ffffff",
                                fontFamily: "inherit",
                                fontSize: "13px",
                              }}
                            />
                            <span style={{ fontSize: "11px", fontWeight: 400, color: "#5f6f67" }}>
                              30-day retail or out-of-pocket price
                            </span>
                          </label>
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px" }}>
                          <label style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <input
                              type="checkbox"
                              checked={med.requiresPriorAuth}
                              onChange={(e) =>
                                updateMedication(idx, { requiresPriorAuth: e.target.checked })
                              }
                            />
                            Requires Prior Authorization (insurance approval before coverage)
                          </label>

                         {intake.medications.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeMedication(idx)}
                              style={{
                                background: "none",
                                border: "none",
                                color: "#4b5852",
                                textDecoration: "underline",
                                cursor: "pointer",
                                fontSize: "12px",
                                fontFamily: "inherit",
                              }}
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {validationError && (
                    <div
                      role="alert"
                      style={{
                        padding: "10px 12px",
                        borderRadius: "10px",
                        backgroundColor: "#fef3c7",
                        border: "1px solid #fcd34d",
                        color: "#78350f",
                        fontSize: "13px",
                      }}
                    >
                      {validationError}
                    </div>
                  )}

                  <div>
                    <button
                      type="submit"
                      style={{
                        padding: "12px 22px",
                        borderRadius: "12px",
                        border: "none",
                        backgroundColor: "#15803d",
                        color: "#ffffff",
                        fontWeight: 600,
                        fontSize: "14px",
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      Calculate Instant Savings &amp; Matches →
                    </button>
                  </div>
                </form>
              </section>
            )}

            {step === 2 && (
              <section
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #bbf7d0",
                  borderRadius: "24px",
                  padding: "28px",
                  display: "grid",
                  gap: "16px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h2 style={{ fontSize: "24px", fontWeight: 700, margin: 0 }}>
                      Instant Savings &amp; Program Matches
                    </h2>
                    <p style={{ fontSize: "13px", color: "#4b5852", margin: "6px 0 0" }}>
                      2026 FPL: <strong>{summary.fplPercent}%</strong> • Total Est. Savings:{" "}
                      <strong style={{ color: "#15803d" }}>
                        ${summary.totalMonthlySavings.toFixed(2)}/mo
                      </strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    style={{
                      background: "none",
                      border: "none",
                      textDecoration: "underline",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontFamily: "inherit",
                    }}
                  >
                    ← Edit Intake
                  </button>
                </div>

                <div style={{ display: "grid", gap: "10px" }}>
                  {summary.matches.map((match, idx) => {
                    const selected = selectedMatchIndex === idx;
                    return (
                      <div
                        key={match.medicationId}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          setSelectedMatchIndex(idx);
                          setHumanConfirmed(false);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            setSelectedMatchIndex(idx);
                            setHumanConfirmed(false);
                          }
                        }}
                        style={{
                          padding: "16px",
                          borderRadius: "16px",
                          border: selected ? "1.5px solid #15803d" : "1px solid #dce5e0",
                          backgroundColor: selected ? "#f0fdf4" : "#ffffff",
                          cursor: "pointer",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                          <div>
                            <div style={{ fontSize: "11px", fontWeight: 700, color: "#15803d" }}>
                              {match.programType.toUpperCase()}
                            </div>
                            <div style={{ fontWeight: 700, fontSize: "15px" }}>
                              {match.medicationName} ({match.dosage}) — {match.programName}
                            </div>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ fontWeight: 700, color: "#14532d", fontSize: "14px" }}>
                              Save ~${match.estimatedMonthlySavings.toFixed(2)}/mo
                            </div>
                            <div style={{ fontSize: "12px", color: "#4b5852" }}>
                              Out-of-pocket: ${match.projectedMonthlyOutOfPocket.toFixed(2)}/mo
                            </div>
                          </div>
                        </div>
                        <p style={{ fontSize: "13px", color: "#3f4a45", margin: "8px 0 0", lineHeight: 1.5 }}>
                          {match.plainLanguageSummary}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    style={{
                      padding: "12px 22px",
                      borderRadius: "12px",
                      border: "none",
                      backgroundColor: "#15803d",
                      color: "#ffffff",
                      fontWeight: 600,
                      fontSize: "14px",
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    Generate Draft Packet →
                  </button>
                </div>
              </section>
            )}

            {step === 3 && selectedMatch && (
              <section
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #bbf7d0",
                  borderRadius: "24px",
                  padding: "28px",
                  display: "grid",
                  gap: "16px",
                }}
              >
                <h2 style={{ fontSize: "24px", fontWeight: 700, margin: 0 }}>
                  Draft Application &amp; Appeal Packet
                </h2>

                <div
                  style={{
                    padding: "16px",
                    borderRadius: "14px",
                    backgroundColor: "#f0fdf4",
                    border: "1px solid #bbf7d0",
                    fontSize: "13px",
                    lineHeight: 1.6,
                  }}
                >
                  <strong>Draft Rationale Summary:</strong>
                  <p style={{ margin: "6px 0 0" }}>{selectedMatch.draftAppealRationale}</p>
                </div>

                <div
                  style={{
                    padding: "16px",
                    borderRadius: "14px",
                    backgroundColor: "#fffbeb",
                    border: "1px solid #fcd34d",
                    color: "#78350f",
                    fontSize: "13px",
                  }}
                >
                  <strong>Human Verification Needed (Left Blank in PDF):</strong>
                  <ul style={{ margin: "8px 0 0", paddingLeft: "20px" }}>
                    {selectedMatch.missingFieldsToVerify.map((field) => (
                      <li key={field}>{field}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    style={{
                      padding: "10px 16px",
                      borderRadius: "12px",
                      border: "1px solid #cbd5d0",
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
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    Proceed to Review &amp; Export →
                  </button>
                </div>
              </section>
            )}

            {step === 4 && selectedMatch && (
              <section
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #bbf7d0",
                  borderRadius: "24px",
                  padding: "28px",
                  display: "grid",
                  gap: "16px",
                }}
              >
                <h2 style={{ fontSize: "24px", fontWeight: 700, margin: 0 }}>
                  Review Before Submitting &amp; Export PDF
                </h2>

                <div
                  style={{
                    padding: "14px",
                    borderRadius: "14px",
                    backgroundColor: "#f7fbf9",
                    border: "1px solid #dce5e0",
                    fontSize: "13px",
                    display: "grid",
                    gap: "4px",
                  }}
                >
                  <div>
                    <strong>Applicant:</strong> {intake.patientFullName} (DOB: {intake.dateOfBirth})
                  </div>
                  <div>
                    <strong>Selected Program:</strong> {selectedMatch.programName}
                  </div>
                  <div>
                    <strong>Projected Monthly Out-of-Pocket:</strong> $
                    {selectedMatch.projectedMonthlyOutOfPocket.toFixed(2)}/mo (Est. savings $
                    {selectedMatch.estimatedMonthlySavings.toFixed(2)}/mo)
                  </div>
                </div>

                <label
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    padding: "14px",
                    borderRadius: "14px",
                    backgroundColor: "#f0fdf4",
                    border: "1px solid #bbf7d0",
                    fontSize: "13px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={humanConfirmed}
                    onChange={(e) => setHumanConfirmed(e.target.checked)}
                    style={{ marginTop: "3px" }}
                  />
                  <span>
                    I have reviewed the draft details above and understand Salus never auto-submits
                    forms. A human or licensed clinical navigator must verify blank fields before
                    submission.
                  </span>
                </label>

                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    style={{
                      padding: "10px 16px",
                      borderRadius: "12px",
                      border: "1px solid #cbd5d0",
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
                      backgroundColor: !humanConfirmed || isExporting ? "#cbd5d0" : "#15803d",
                      color: "#ffffff",
                      fontWeight: 600,
                      cursor: !humanConfirmed || isExporting ? "not-allowed" : "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    {isExporting ? "Generating PDF..." : "Download Multi-Page Review PDF"}
                  </button>
                </div>
              </section>
            )}
          </div>
        )}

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
              <div>
                <h2 style={{ fontSize: "26px", fontWeight: 700, margin: 0 }}>
                  Lower-Cost Medicine &amp; Formulary Alternatives
                </h2>
                <p style={{ fontSize: "14px", color: "#4b5852", margin: "6px 0 0" }}>
                  Live autocomplete via NIH RxNorm &amp; product lookup via openFDA.{" "}
                  {isSearchingMeds ? "Searching..." : ""}
                </p>
              </div>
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
                placeholder="Type any medication name (e.g., Dulaglutide, Apixaban, Lisinopril)..."
                value={altSearch}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 160)}
                onChange={(e) => {
                  setAltSearch(e.target.value);
                  setShowSuggestions(true);
                }}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "12px 16px",
                  borderRadius: "14px",
                  border: "1px solid #cbd5d0",
                  fontSize: "14px",
                  fontFamily: "inherit",
                }}
              />

              {showSuggestions && liveSuggestions.length > 0 && (
                <div
                  style={{
                    marginTop: "6px",
                    border: "1px solid #bbf7d0",
                    borderRadius: "14px",
                    backgroundColor: "#ffffff",
                    boxShadow: "0 10px 24px rgba(20, 38, 28, 0.08)",
                    overflow: "hidden",
                  }}
                >
                  {liveSuggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onMouseDown={() => {
                        setAltSearch(suggestion);
                        setShowSuggestions(false);
                      }}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        padding: "10px 16px",
                        border: "none",
                        borderBottom: "1px solid #eef4f0",
                        backgroundColor: "#ffffff",
                        color: "#1c2421",
                        fontSize: "13px",
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div style={{ display: "grid", gap: "12px" }}>
              {liveAlternatives.length === 0 ? (
                <div
                  style={{
                    padding: "20px",
                    borderRadius: "14px",
                    backgroundColor: "#f7fbf9",
                    border: "1px solid #dce5e0",
                    fontSize: "14px",
                    color: "#4b5852",
                  }}
                >
                  No matches found for &ldquo;{altSearch}&rdquo;. Try another drug name or clear
                  the search box.
                </div>
              ) : (
                liveAlternatives.map((item, i) => (
                  <div
                    key={`${item.brandOrTarget}-${i}`}
                    style={{
                      border: "1px solid #bbf7d0",
                      borderRadius: "16px",
                      padding: "18px",
                      backgroundColor: "#f7fbf9",
                      display: "grid",
                      gap: "8px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        gap: "8px",
                      }}
                    >
                      <div>
                        <span style={{ fontSize: "12px", color: "#5f6f67" }}>
                          Medication / Target: {item.brandOrTarget}
                        </span>
                        <h3 style={{ margin: "2px 0 0", fontSize: "17px", color: "#14261c" }}>
                          {item.genericOrAlternative}
                        </h3>
                      </div>
                      <span
                        style={{
                          height: "fit-content",
                          backgroundColor: "#dcfce7",
                          color: "#166534",
                          fontWeight: 700,
                          fontSize: "13px",
                          padding: "4px 12px",
                          borderRadius: "999px",
                        }}
                      >
                        Est. ~${item.estimatedDiscountMonthly}/mo (vs. ${item.typicalRetailMonthly}/mo retail)
                      </span>
                    </div>
                    <p style={{ fontSize: "13px", color: "#3f4a45", margin: 0 }}>{item.formularyNote}</p>
                    <p style={{ fontSize: "12px", color: "#166534", margin: 0, fontWeight: 600 }}>
                      Clinical Note: {item.clinicalGuardrail}
                    </p>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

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
              <div>
                <h2 style={{ fontSize: "26px", fontWeight: 700, margin: 0 }}>
                  Top 10 Pharmacies Near Your ZIP Code
                </h2>
                <p style={{ fontSize: "14px", color: "#4b5852", margin: "6px 0 0" }}>
                  {resolvedZip
                    ? `Showing up to ${pharmacies.length} pharmacies near ${cityState} (${resolvedZip}) • Location data © OpenStreetMap contributors.`
                    : "Enter any 5-digit U.S. ZIP code below to look up nearby pharmacies and open any location in Google Maps."}
                </p>
              </div>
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

            <form onSubmit={handleZipSearch} style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <input
                type="text"
                inputMode="numeric"
                maxLength={5}
                placeholder="Enter Zip Code"
                value={zipInput}
                onChange={(e) => setZipInput(e.target.value)}
                style={{
                  padding: "12px 16px",
                  borderRadius: "12px",
                  border: "1px solid #cbd5d0",
                  fontSize: "14px",
                  width: "210px",
                  fontFamily: "inherit",
                }}
              />
              <button
                type="submit"
                disabled={isSearchingPharmacies}
                style={{
                  padding: "12px 20px",
                  borderRadius: "12px",
                  border: "none",
                  backgroundColor: isSearchingPharmacies ? "#86efac" : "#15803d",
                  color: "#ffffff",
                  fontWeight: 600,
                  fontSize: "14px",
                  cursor: isSearchingPharmacies ? "wait" : "pointer",
                  fontFamily: "inherit",
                }}
              >
                {isSearchingPharmacies ? "Searching..." : "Search Top 10 Pharmacies"}
              </button>
            </form>

            {pharmacyError && (
              <div
                role="alert"
                style={{
                  padding: "12px 14px",
                  borderRadius: "12px",
                  backgroundColor: "#fef3c7",
                  border: "1px solid #fcd34d",
                  color: "#78350f",
                  fontSize: "13px",
                }}
              >
                {pharmacyError}
              </div>
            )}

            {pharmacies.length > 0 && (
              <div style={{ display: "grid", gap: "12px" }}>
                {pharmacies.map((pharmacy, index) => (
                  <div
                    key={pharmacy.id}
                    style={{
                      border: "1px solid #bbf7d0",
                      borderRadius: "16px",
                      padding: "18px",
                      backgroundColor: "#f7fbf9",
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <div style={{ display: "grid", gap: "4px" }}>
                      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }}>
                        <span style={{ fontWeight: 700, fontSize: "16px" }}>
                          #{index + 1} {pharmacy.name}
                        </span>
                        <span
                          style={{
                            backgroundColor: "#dcfce7",
                            color: "#166534",
                            fontSize: "11px",
                            fontWeight: 700,
                            padding: "3px 9px",
                            borderRadius: "999px",
                          }}
                        >
                          {pharmacy.category} • {pharmacy.distanceMiles}
                        </span>
                      </div>
                      <div style={{ fontSize: "13px", color: "#4b5852" }}>
                        {pharmacy.address} • {pharmacy.hours}
                      </div>
                      <div style={{ fontSize: "12px", color: "#166534", fontWeight: 600 }}>
                        {pharmacy.programNotes}
                      </div>
                    </div>

                    <a
                      href={pharmacy.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        padding: "10px 14px",
                        borderRadius: "10px",
                        backgroundColor: "#15803d",
                        color: "#ffffff",
                        fontSize: "12px",
                        fontWeight: 600,
                        textDecoration: "none",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Open in Google Maps ↗
                    </a>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}