module.exports = [
"[project]/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SalusHomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$salus$2d$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/salus-schema.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$savings$2d$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/savings-engine.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pdf$2d$packet$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/pdf-packet.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$safe$2d$logger$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/safe-logger.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pharmacy$2d$tools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/pharmacy-tools.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
const STEPS = [
    {
        num: 1,
        label: "Intake & Upload"
    },
    {
        num: 2,
        label: "Instant Savings"
    },
    {
        num: 3,
        label: "Draft Packet"
    },
    {
        num: 4,
        label: "Review & Export"
    }
];
function SalusHomePage() {
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("home");
    const [step, setStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [intake, setIntake] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$salus$2d$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEMO_PERSONAS"].chronicCare);
    const [uploadedFileName, setUploadedFileName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedMatchIndex, setSelectedMatchIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [humanConfirmed, setHumanConfirmed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [validationError, setValidationError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isExporting, setIsExporting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // Live Alternatives state (RxNorm + openFDA)
    const [altSearch, setAltSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [showSuggestions, setShowSuggestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [liveSuggestions, setLiveSuggestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [liveAlternatives, setLiveAlternatives] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pharmacy$2d$tools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MEDICATION_ALTERNATIVES"]);
    const [isSearchingMeds, setIsSearchingMeds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // Real ZIP Pharmacy Finder state (Zippopotam.us + OpenStreetMap Overpass)
    const [zipInput, setZipInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [resolvedZip, setResolvedZip] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [cityState, setCityState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [pharmacies, setPharmacies] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [pharmacyError, setPharmacyError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isSearchingPharmacies, setIsSearchingPharmacies] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const summary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$savings$2d$engine$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["matchAssistancePrograms"])(intake), [
        intake
    ]);
    const selectedMatch = summary.matches[selectedMatchIndex] ?? summary.matches[0];
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useEffect(()=>{
        let active = true;
        setIsSearchingMeds(true);
        const timer = setTimeout(async ()=>{
            const [sugs, alts] = await Promise.all([
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pharmacy$2d$tools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchRxNormSuggestions"])(altSearch),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pharmacy$2d$tools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["searchOpenFdaAlternatives"])(altSearch)
            ]);
            if (!active) return;
            setLiveSuggestions(sugs);
            setLiveAlternatives(alts);
            setIsSearchingMeds(false);
        }, 200);
        return ()=>{
            active = false;
            clearTimeout(timer);
        };
    }, [
        altSearch
    ]);
    async function handleZipSearch(e) {
        e.preventDefault();
        const clean = zipInput.replace(/\D/g, "").slice(0, 5);
        if (clean.length < 5) {
            setPharmacyError("Please enter a valid 5-digit U.S. ZIP code.");
            return;
        }
        setIsSearchingPharmacies(true);
        setPharmacyError(null);
        try {
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pharmacy$2d$tools$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchRealPharmaciesByZip"])(clean);
            setResolvedZip(data.resolvedZip);
            setCityState(data.cityState);
            setPharmacies(data.pharmacies);
            if (data.pharmacies.length === 0) {
                setPharmacyError(`No pharmacy entries returned near ZIP ${clean} — try another nearby ZIP code.`);
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$safe$2d$logger$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["logSafeEvent"])("pharmacy_zip_searched", {
                zipPrefix: clean.slice(0, 3),
                count: data.pharmacies.length
            });
        } catch (err) {
            setPharmacies([]);
            setPharmacyError(err instanceof Error ? err.message : "Could not look up pharmacies right now.");
        } finally{
            setIsSearchingPharmacies(false);
        }
    }
    function handlePrescriptionUpload(e) {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadedFileName(file.name);
        setIntake(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$salus$2d$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEMO_PERSONAS"].chronicCare);
        setValidationError(null);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$safe$2d$logger$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["logSafeEvent"])("ephemeral_prescription_uploaded", {
            fileType: file.type || "unknown"
        });
    }
    function applyDemoPersona(key) {
        setIntake(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$salus$2d$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEMO_PERSONAS"][key]);
        setSelectedMatchIndex(0);
        setHumanConfirmed(false);
        setValidationError(null);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$safe$2d$logger$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["logSafeEvent"])("demo_persona_selected", {
            persona: key
        });
    }
    function updateMedication(index, patch) {
        const nextMeds = intake.medications.map((med, idx)=>idx === index ? {
                ...med,
                ...patch
            } : med);
        setIntake({
            ...intake,
            medications: nextMeds
        });
    }
    function addMedication() {
        const newMed = {
            id: `med-${Date.now()}`,
            name: "",
            dosage: "",
            monthlyRetailCost: 0,
            requiresPriorAuth: false,
            diagnosisNote: ""
        };
        setIntake({
            ...intake,
            medications: [
                ...intake.medications,
                newMed
            ]
        });
    }
    function removeMedication(index) {
        if (intake.medications.length <= 1) return;
        const nextMeds = intake.medications.filter((_, idx)=>idx !== index);
        setIntake({
            ...intake,
            medications: nextMeds
        });
        setSelectedMatchIndex(0);
    }
    function handleContinueToStep2(e) {
        e.preventDefault();
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$salus$2d$schema$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SalusIntakeSchema"].safeParse(intake);
        if (!parsed.success) {
            setValidationError(parsed.error.issues[0]?.message ?? "Please complete all required fields.");
            return;
        }
        setValidationError(null);
        setStep(2);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$safe$2d$logger$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["logSafeEvent"])("intake_validated", {
            medicationCount: parsed.data.medications.length
        });
    }
    async function handleDownloadPdf() {
        if (!selectedMatch || !humanConfirmed) return;
        setIsExporting(true);
        try {
            const pdfBytes = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$pdf$2d$packet$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["buildReviewPacketPdf"])(intake, summary.fplPercent, selectedMatch);
            const safeBytes = new Uint8Array(pdfBytes);
            const blob = new Blob([
                safeBytes
            ], {
                type: "application/pdf"
            });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `salus-${selectedMatch.medicationName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-packet.pdf`;
            link.click();
            URL.revokeObjectURL(url);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$safe$2d$logger$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["logSafeEvent"])("review_packet_downloaded", {
                programType: selectedMatch.programType
            });
        } finally{
            setIsExporting(false);
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            minHeight: "100vh",
            background: "radial-gradient(circle at top right, #d1fae5 0%, #f7fbf9 42%, #ffffff 100%)",
            color: "#1c2421",
            fontFamily: "inherit"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                style: {
                    borderBottom: "1px solid #a7f3d0",
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    backdropFilter: "blur(8px)",
                    position: "sticky",
                    top: 0,
                    zIndex: 10
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        maxWidth: "1040px",
                        margin: "0 auto",
                        padding: "14px 24px",
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px"
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>setView("home"),
                            style: {
                                background: "none",
                                border: "none",
                                padding: 0,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                                fontFamily: "inherit"
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        width: "32px",
                                        height: "32px",
                                        borderRadius: "10px",
                                        backgroundColor: "#15803d",
                                        color: "#ffffff",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: "17px",
                                        fontWeight: 700
                                    },
                                    children: "S"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 251,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        fontSize: "22px",
                                        fontWeight: 700,
                                        color: "#14532d",
                                        letterSpacing: "-0.02em"
                                    },
                                    children: "Salus"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 267,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 237,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            style: {
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "8px"
                            },
                            children: [
                                {
                                    id: "home",
                                    label: "Home"
                                },
                                {
                                    id: "advocate",
                                    label: "Upload Rx & Savings"
                                },
                                {
                                    id: "alternatives",
                                    label: "Find Alternatives"
                                },
                                {
                                    id: "pharmacy",
                                    label: "Nearest Pharmacy"
                                }
                            ].map((nav)=>{
                                const active = view === nav.id;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setView(nav.id),
                                    style: {
                                        padding: "8px 15px",
                                        borderRadius: "999px",
                                        border: active ? "1px solid #15803d" : "1px solid transparent",
                                        backgroundColor: active ? "#ecfdf5" : "transparent",
                                        color: active ? "#166534" : "#3f4a45",
                                        fontSize: "13px",
                                        fontWeight: active ? 600 : 500,
                                        cursor: "pointer",
                                        fontFamily: "inherit"
                                    },
                                    children: nav.label
                                }, nav.id, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 290,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 279,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.tsx",
                    lineNumber: 225,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                style: {
                    maxWidth: "1040px",
                    margin: "0 auto",
                    padding: "40px 24px 72px"
                },
                children: [
                    view === "home" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "grid",
                            gap: "36px"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                style: {
                                    backgroundColor: "#ffffff",
                                    border: "1px solid #bbf7d0",
                                    borderRadius: "28px",
                                    padding: "44px 36px",
                                    boxShadow: "0 12px 32px rgba(21, 128, 61, 0.06)",
                                    display: "grid",
                                    gap: "20px"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: "flex",
                                            flexWrap: "wrap",
                                            gap: "8px"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    backgroundColor: "#dcfce7",
                                                    color: "#166534",
                                                    fontSize: "12px",
                                                    fontWeight: 600,
                                                    padding: "6px 14px",
                                                    borderRadius: "999px"
                                                },
                                                children: "AI Healthcare Advocate • Human-Verified"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 329,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    backgroundColor: "#f3f6f4",
                                                    color: "#3f4a45",
                                                    fontSize: "12px",
                                                    fontWeight: 500,
                                                    padding: "6px 14px",
                                                    borderRadius: "999px"
                                                },
                                                children: "Ephemeral & HIPAA-Safe • Zero PHI Stored"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 341,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 328,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        style: {
                                            fontSize: "clamp(30px, 4.6vw, 44px)",
                                            fontWeight: 700,
                                            lineHeight: 1.18,
                                            letterSpacing: "-0.025em",
                                            margin: 0,
                                            maxWidth: "760px",
                                            color: "#14261c"
                                        },
                                        children: "Stop overpaying for prescriptions or drowning in insurance paperwork."
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 355,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            fontSize: "16px",
                                            lineHeight: 1.65,
                                            color: "#4b5852",
                                            maxWidth: "680px",
                                            margin: 0
                                        },
                                        children: "Salus helps patients, families, and community clinics check financial assistance eligibility, explore medication alternatives via RxNorm & openFDA, find nearby pharmacies by ZIP code, and prepare draft appeal packets for clinician review."
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 369,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: "flex",
                                            flexWrap: "wrap",
                                            gap: "12px",
                                            paddingTop: "6px"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>{
                                                    setStep(1);
                                                    setView("advocate");
                                                },
                                                style: {
                                                    padding: "14px 24px",
                                                    borderRadius: "14px",
                                                    border: "none",
                                                    backgroundColor: "#15803d",
                                                    color: "#ffffff",
                                                    fontSize: "14px",
                                                    fontWeight: 600,
                                                    cursor: "pointer",
                                                    boxShadow: "0 6px 18px rgba(21, 128, 61, 0.22)",
                                                    fontFamily: "inherit"
                                                },
                                                children: "Upload Prescription & Start Savings →"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 385,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setView("alternatives"),
                                                style: {
                                                    padding: "14px 20px",
                                                    borderRadius: "14px",
                                                    border: "1px solid #86efac",
                                                    backgroundColor: "#f0fdf4",
                                                    color: "#166534",
                                                    fontSize: "14px",
                                                    fontWeight: 600,
                                                    cursor: "pointer",
                                                    fontFamily: "inherit"
                                                },
                                                children: "Find Medicine Alternatives"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 407,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setView("pharmacy"),
                                                style: {
                                                    padding: "14px 20px",
                                                    borderRadius: "14px",
                                                    border: "1px solid #d1dbd5",
                                                    backgroundColor: "#ffffff",
                                                    color: "#1c2421",
                                                    fontSize: "14px",
                                                    fontWeight: 600,
                                                    cursor: "pointer",
                                                    fontFamily: "inherit"
                                                },
                                                children: "Find Nearest Pharmacy by ZIP"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 425,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 384,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 317,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                style: {
                                    display: "grid",
                                    gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
                                    gap: "18px"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            backgroundColor: "#ffffff",
                                            border: "1px solid #bbf7d0",
                                            borderRadius: "22px",
                                            padding: "24px",
                                            display: "grid",
                                            gap: "10px"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    fontSize: "12px",
                                                    fontWeight: 700,
                                                    color: "#15803d"
                                                },
                                                children: "01 • INSTANT SAVINGS & FORMS"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 462,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                style: {
                                                    fontSize: "20px",
                                                    fontWeight: 700,
                                                    margin: 0
                                                },
                                                children: "Upload Rx & Match Programs"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 465,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                style: {
                                                    fontSize: "14px",
                                                    color: "#4b5852",
                                                    margin: 0,
                                                    lineHeight: 1.6
                                                },
                                                children: "Upload a prescription file or use a demo profile to estimate 2026 Federal Poverty Level savings and download a draft packet."
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 468,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>{
                                                    setStep(1);
                                                    setView("advocate");
                                                },
                                                style: {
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
                                                    fontFamily: "inherit"
                                                },
                                                children: "Open Savings Advocate →"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 472,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 452,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            backgroundColor: "#ffffff",
                                            border: "1px solid #bbf7d0",
                                            borderRadius: "22px",
                                            padding: "24px",
                                            display: "grid",
                                            gap: "10px"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    fontSize: "12px",
                                                    fontWeight: 700,
                                                    color: "#15803d"
                                                },
                                                children: "02 • LIVE RXNORM & OPENFDA"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 506,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                style: {
                                                    fontSize: "20px",
                                                    fontWeight: 700,
                                                    margin: 0
                                                },
                                                children: "Compare Medicine Alternatives"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 509,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                style: {
                                                    fontSize: "14px",
                                                    color: "#4b5852",
                                                    margin: 0,
                                                    lineHeight: 1.6
                                                },
                                                children: "Type any medication name for live autocomplete suggestions and generic / active-ingredient lookups."
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 512,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setView("alternatives"),
                                                style: {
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
                                                    fontFamily: "inherit"
                                                },
                                                children: "Browse Alternatives →"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 516,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 496,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            backgroundColor: "#ffffff",
                                            border: "1px solid #bbf7d0",
                                            borderRadius: "22px",
                                            padding: "24px",
                                            display: "grid",
                                            gap: "10px"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    fontSize: "12px",
                                                    fontWeight: 700,
                                                    color: "#15803d"
                                                },
                                                children: "03 • REAL ZIP PHARMACIES"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 547,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                style: {
                                                    fontSize: "20px",
                                                    fontWeight: 700,
                                                    margin: 0
                                                },
                                                children: "Top 10 Pharmacies by ZIP"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 550,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                style: {
                                                    fontSize: "14px",
                                                    color: "#4b5852",
                                                    margin: 0,
                                                    lineHeight: 1.6
                                                },
                                                children: "Enter a 5-digit ZIP code to find nearby pharmacies and open any location directly in Google Maps."
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 553,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setView("pharmacy"),
                                                style: {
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
                                                    fontFamily: "inherit"
                                                },
                                                children: "Search by ZIP Code →"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 557,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 537,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 445,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 316,
                        columnNumber: 11
                    }, this),
                    view === "advocate" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "grid",
                            gap: "20px"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: "flex",
                                    flexWrap: "wrap",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    gap: "12px"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setView("home"),
                                        style: {
                                            background: "none",
                                            border: "none",
                                            padding: 0,
                                            color: "#4b5852",
                                            fontSize: "13px",
                                            fontWeight: 600,
                                            cursor: "pointer",
                                            fontFamily: "inherit"
                                        },
                                        children: "← Back to Salus Home"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 592,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: "flex",
                                            flexWrap: "wrap",
                                            gap: "8px"
                                        },
                                        children: STEPS.map((item)=>{
                                            const active = step === item.num;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    padding: "6px 14px",
                                                    borderRadius: "999px",
                                                    fontSize: "12px",
                                                    fontWeight: active ? 700 : 500,
                                                    backgroundColor: active ? "#15803d" : "#ffffff",
                                                    color: active ? "#ffffff" : "#4b5852",
                                                    border: "1px solid #bbf7d0"
                                                },
                                                children: [
                                                    item.num,
                                                    ". ",
                                                    item.label
                                                ]
                                            }, item.num, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 613,
                                                columnNumber: 21
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 609,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 583,
                                columnNumber: 13
                            }, this),
                            step === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                style: {
                                    backgroundColor: "#ffffff",
                                    border: "1px solid #bbf7d0",
                                    borderRadius: "24px",
                                    padding: "28px",
                                    display: "grid",
                                    gap: "20px"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            border: "1.5px dashed #4ade80",
                                            backgroundColor: "#f0fdf4",
                                            borderRadius: "18px",
                                            padding: "20px",
                                            display: "flex",
                                            flexWrap: "wrap",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            gap: "14px"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontWeight: 700,
                                                            fontSize: "14px",
                                                            color: "#14532d"
                                                        },
                                                        children: "Upload Prescription File or Photo (Ephemeral Browser Memory)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 657,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        style: {
                                                            fontSize: "12px",
                                                            color: "#4b5852",
                                                            margin: "4px 0 0"
                                                        },
                                                        children: uploadedFileName ? `Selected in browser memory: ${uploadedFileName} — review & confirm the fields below.` : "Files stay strictly in your browser session (never stored on a server). You can also load a demo profile."
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 660,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 656,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: "flex",
                                                    flexWrap: "wrap",
                                                    gap: "8px"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        style: {
                                                            padding: "9px 15px",
                                                            borderRadius: "12px",
                                                            backgroundColor: "#15803d",
                                                            color: "#ffffff",
                                                            fontSize: "12px",
                                                            fontWeight: 600,
                                                            cursor: "pointer"
                                                        },
                                                        children: [
                                                            "Choose Rx File",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "file",
                                                                accept: ".pdf,image/*",
                                                                onChange: handlePrescriptionUpload,
                                                                style: {
                                                                    display: "none"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 680,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 668,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>applyDemoPersona("chronicCare"),
                                                        style: {
                                                            padding: "9px 13px",
                                                            borderRadius: "12px",
                                                            border: "1px solid #86efac",
                                                            backgroundColor: "#ffffff",
                                                            color: "#166534",
                                                            fontSize: "12px",
                                                            fontWeight: 600,
                                                            cursor: "pointer",
                                                            fontFamily: "inherit"
                                                        },
                                                        children: "Demo: Jane Doe"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 687,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>applyDemoPersona("underinsuredFamily"),
                                                        style: {
                                                            padding: "9px 13px",
                                                            borderRadius: "12px",
                                                            border: "1px solid #86efac",
                                                            backgroundColor: "#ffffff",
                                                            color: "#166534",
                                                            fontSize: "12px",
                                                            fontWeight: 600,
                                                            cursor: "pointer",
                                                            fontFamily: "inherit"
                                                        },
                                                        children: "Demo: Carlos Vega"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 704,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 667,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 643,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                        onSubmit: handleContinueToStep2,
                                        style: {
                                            display: "grid",
                                            gap: "16px"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: "grid",
                                                    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                                                    gap: "14px"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        style: {
                                                            display: "grid",
                                                            gap: "6px",
                                                            fontSize: "13px",
                                                            fontWeight: 600
                                                        },
                                                        children: [
                                                            "Patient Name (Synthetic / Demo Label)",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: intake.patientFullName,
                                                                onChange: (e)=>setIntake({
                                                                        ...intake,
                                                                        patientFullName: e.target.value
                                                                    }),
                                                                style: {
                                                                    padding: "10px 12px",
                                                                    borderRadius: "12px",
                                                                    border: "1px solid #cbd5d0",
                                                                    fontFamily: "inherit"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 734,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 732,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        style: {
                                                            display: "grid",
                                                            gap: "6px",
                                                            fontSize: "13px",
                                                            fontWeight: 600
                                                        },
                                                        children: [
                                                            "Date of Birth",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "date",
                                                                value: intake.dateOfBirth,
                                                                onChange: (e)=>setIntake({
                                                                        ...intake,
                                                                        dateOfBirth: e.target.value
                                                                    }),
                                                                style: {
                                                                    padding: "10px 12px",
                                                                    borderRadius: "12px",
                                                                    border: "1px solid #cbd5d0",
                                                                    fontFamily: "inherit"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 749,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 747,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        style: {
                                                            display: "grid",
                                                            gap: "6px",
                                                            fontSize: "13px",
                                                            fontWeight: 600
                                                        },
                                                        children: [
                                                            "Insurance Plan",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "text",
                                                                value: intake.insurancePlan,
                                                                onChange: (e)=>setIntake({
                                                                        ...intake,
                                                                        insurancePlan: e.target.value
                                                                    }),
                                                                style: {
                                                                    padding: "10px 12px",
                                                                    borderRadius: "12px",
                                                                    border: "1px solid #cbd5d0",
                                                                    fontFamily: "inherit"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 764,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 762,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        style: {
                                                            display: "grid",
                                                            gap: "6px",
                                                            fontSize: "13px",
                                                            fontWeight: 600
                                                        },
                                                        children: [
                                                            "Formulary Tier",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                value: intake.formularyTier,
                                                                onChange: (e)=>setIntake({
                                                                        ...intake,
                                                                        formularyTier: e.target.value
                                                                    }),
                                                                style: {
                                                                    padding: "10px 12px",
                                                                    borderRadius: "12px",
                                                                    border: "1px solid #cbd5d0",
                                                                    fontFamily: "inherit"
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "Tier 1 (Generic)",
                                                                        children: "Tier 1 (Generic)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/page.tsx",
                                                                        lineNumber: 794,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "Tier 2 (Preferred Brand)",
                                                                        children: "Tier 2 (Preferred Brand)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/page.tsx",
                                                                        lineNumber: 795,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "Tier 3 (Non-Preferred)",
                                                                        children: "Tier 3 (Non-Preferred)"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/page.tsx",
                                                                        lineNumber: 796,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "Uninsured / High Deductible",
                                                                        children: "Uninsured / High Deductible"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/page.tsx",
                                                                        lineNumber: 797,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 779,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 777,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        style: {
                                                            display: "grid",
                                                            gap: "6px",
                                                            fontSize: "13px",
                                                            fontWeight: 600
                                                        },
                                                        children: [
                                                            "Annual Household Income ($)",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "number",
                                                                min: 0,
                                                                step: 100,
                                                                value: intake.annualHouseholdIncome,
                                                                onChange: (e)=>setIntake({
                                                                        ...intake,
                                                                        annualHouseholdIncome: Number(e.target.value)
                                                                    }),
                                                                style: {
                                                                    padding: "10px 12px",
                                                                    borderRadius: "12px",
                                                                    border: "1px solid #cbd5d0",
                                                                    fontFamily: "inherit"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 803,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 801,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        style: {
                                                            display: "grid",
                                                            gap: "6px",
                                                            fontSize: "13px",
                                                            fontWeight: 600
                                                        },
                                                        children: [
                                                            "Household Size",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                type: "number",
                                                                min: 1,
                                                                max: 15,
                                                                value: intake.householdSize,
                                                                onChange: (e)=>setIntake({
                                                                        ...intake,
                                                                        householdSize: Number(e.target.value)
                                                                    }),
                                                                style: {
                                                                    padding: "10px 12px",
                                                                    borderRadius: "12px",
                                                                    border: "1px solid #cbd5d0",
                                                                    fontFamily: "inherit"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 822,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 820,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 725,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: "grid",
                                                    gap: "10px"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            display: "flex",
                                                            justifyContent: "space-between",
                                                            alignItems: "center"
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                style: {
                                                                    fontSize: "13px"
                                                                },
                                                                children: [
                                                                    "Prescriptions (",
                                                                    intake.medications.length,
                                                                    ")"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 842,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: addMedication,
                                                                style: {
                                                                    background: "none",
                                                                    border: "none",
                                                                    color: "#166534",
                                                                    fontWeight: 600,
                                                                    fontSize: "12px",
                                                                    cursor: "pointer",
                                                                    textDecoration: "underline",
                                                                    fontFamily: "inherit"
                                                                },
                                                                children: "+ Add Medication"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 845,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 841,
                                                        columnNumber: 21
                                                    }, this),
                                                    intake.medications.map((med, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            style: {
                                                                border: "1px solid #bbf7d0",
                                                                backgroundColor: "#f7fbf9",
                                                                borderRadius: "14px",
                                                                padding: "14px",
                                                                display: "grid",
                                                                gap: "12px"
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    style: {
                                                                        display: "grid",
                                                                        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                                                                        gap: "12px"
                                                                    },
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            style: {
                                                                                display: "grid",
                                                                                gap: "5px",
                                                                                fontSize: "12px",
                                                                                fontWeight: 600
                                                                            },
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    children: "Medication Name"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/page.tsx",
                                                                                    lineNumber: 883,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "text",
                                                                                    placeholder: "e.g., Metformin or Dulaglutide",
                                                                                    value: med.name,
                                                                                    onChange: (e)=>updateMedication(idx, {
                                                                                            name: e.target.value
                                                                                        }),
                                                                                    style: {
                                                                                        padding: "9px 11px",
                                                                                        borderRadius: "10px",
                                                                                        border: "1px solid #cbd5d0",
                                                                                        backgroundColor: "#ffffff",
                                                                                        fontFamily: "inherit",
                                                                                        fontSize: "13px"
                                                                                    }
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/page.tsx",
                                                                                    lineNumber: 884,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    style: {
                                                                                        fontSize: "11px",
                                                                                        fontWeight: 400,
                                                                                        color: "#5f6f67"
                                                                                    },
                                                                                    children: "Brand or generic name on your label"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/page.tsx",
                                                                                    lineNumber: 898,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/page.tsx",
                                                                            lineNumber: 882,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            style: {
                                                                                display: "grid",
                                                                                gap: "5px",
                                                                                fontSize: "12px",
                                                                                fontWeight: 600
                                                                            },
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    children: "Strength & Tablets / Frequency"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/page.tsx",
                                                                                    lineNumber: 904,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "text",
                                                                                    placeholder: "e.g., 500 mg, 2 tablets daily",
                                                                                    value: med.dosage,
                                                                                    onChange: (e)=>updateMedication(idx, {
                                                                                            dosage: e.target.value
                                                                                        }),
                                                                                    style: {
                                                                                        padding: "9px 11px",
                                                                                        borderRadius: "10px",
                                                                                        border: "1px solid #cbd5d0",
                                                                                        backgroundColor: "#ffffff",
                                                                                        fontFamily: "inherit",
                                                                                        fontSize: "13px"
                                                                                    }
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/page.tsx",
                                                                                    lineNumber: 905,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    style: {
                                                                                        fontSize: "11px",
                                                                                        fontWeight: 400,
                                                                                        color: "#5f6f67"
                                                                                    },
                                                                                    children: "Dose in mg/mcg and how often taken"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/page.tsx",
                                                                                    lineNumber: 919,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/page.tsx",
                                                                            lineNumber: 903,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            style: {
                                                                                display: "grid",
                                                                                gap: "5px",
                                                                                fontSize: "12px",
                                                                                fontWeight: 600
                                                                            },
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    children: "Current Monthly Cost ($)"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/page.tsx",
                                                                                    lineNumber: 925,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "number",
                                                                                    min: 0,
                                                                                    step: "0.01",
                                                                                    placeholder: "e.g., 340",
                                                                                    value: med.monthlyRetailCost,
                                                                                    onChange: (e)=>updateMedication(idx, {
                                                                                            monthlyRetailCost: Number(e.target.value)
                                                                                        }),
                                                                                    style: {
                                                                                        padding: "9px 11px",
                                                                                        borderRadius: "10px",
                                                                                        border: "1px solid #cbd5d0",
                                                                                        backgroundColor: "#ffffff",
                                                                                        fontFamily: "inherit",
                                                                                        fontSize: "13px"
                                                                                    }
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/page.tsx",
                                                                                    lineNumber: 926,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    style: {
                                                                                        fontSize: "11px",
                                                                                        fontWeight: 400,
                                                                                        color: "#5f6f67"
                                                                                    },
                                                                                    children: "30-day retail or out-of-pocket price"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/page.tsx",
                                                                                    lineNumber: 944,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/page.tsx",
                                                                            lineNumber: 924,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 875,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    style: {
                                                                        display: "flex",
                                                                        justifyContent: "space-between",
                                                                        alignItems: "center",
                                                                        fontSize: "12px"
                                                                    },
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            style: {
                                                                                display: "inline-flex",
                                                                                alignItems: "center",
                                                                                gap: "6px"
                                                                            },
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                    type: "checkbox",
                                                                                    checked: med.requiresPriorAuth,
                                                                                    onChange: (e)=>updateMedication(idx, {
                                                                                            requiresPriorAuth: e.target.checked
                                                                                        })
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/page.tsx",
                                                                                    lineNumber: 952,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                "Requires Prior Authorization (insurance approval before coverage)"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/app/page.tsx",
                                                                            lineNumber: 951,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        intake.medications.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            onClick: ()=>removeMedication(idx),
                                                                            style: {
                                                                                background: "none",
                                                                                border: "none",
                                                                                color: "#4b5852",
                                                                                textDecoration: "underline",
                                                                                cursor: "pointer",
                                                                                fontSize: "12px",
                                                                                fontFamily: "inherit"
                                                                            },
                                                                            children: "Remove"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/page.tsx",
                                                                            lineNumber: 963,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/page.tsx",
                                                                    lineNumber: 950,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, med.id, true, {
                                                            fileName: "[project]/app/page.tsx",
                                                            lineNumber: 864,
                                                            columnNumber: 23
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 840,
                                                columnNumber: 19
                                            }, this),
                                            validationError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                role: "alert",
                                                style: {
                                                    padding: "10px 12px",
                                                    borderRadius: "10px",
                                                    backgroundColor: "#fef3c7",
                                                    border: "1px solid #fcd34d",
                                                    color: "#78350f",
                                                    fontSize: "13px"
                                                },
                                                children: validationError
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 985,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "submit",
                                                    style: {
                                                        padding: "12px 22px",
                                                        borderRadius: "12px",
                                                        border: "none",
                                                        backgroundColor: "#15803d",
                                                        color: "#ffffff",
                                                        fontWeight: 600,
                                                        fontSize: "14px",
                                                        cursor: "pointer",
                                                        fontFamily: "inherit"
                                                    },
                                                    children: "Calculate Instant Savings & Matches →"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.tsx",
                                                    lineNumber: 1001,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1000,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 724,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 633,
                                columnNumber: 15
                            }, this),
                            step === 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                style: {
                                    backgroundColor: "#ffffff",
                                    border: "1px solid #bbf7d0",
                                    borderRadius: "24px",
                                    padding: "28px",
                                    display: "grid",
                                    gap: "16px"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        style: {
                                                            fontSize: "24px",
                                                            fontWeight: 700,
                                                            margin: 0
                                                        },
                                                        children: "Instant Savings & Program Matches"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 1035,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        style: {
                                                            fontSize: "13px",
                                                            color: "#4b5852",
                                                            margin: "6px 0 0"
                                                        },
                                                        children: [
                                                            "2026 FPL: ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                children: [
                                                                    summary.fplPercent,
                                                                    "%"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 1039,
                                                                columnNumber: 33
                                                            }, this),
                                                            " • Total Est. Savings:",
                                                            " ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                style: {
                                                                    color: "#15803d"
                                                                },
                                                                children: [
                                                                    "$",
                                                                    summary.totalMonthlySavings.toFixed(2),
                                                                    "/mo"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 1040,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 1038,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1034,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setStep(1),
                                                style: {
                                                    background: "none",
                                                    border: "none",
                                                    textDecoration: "underline",
                                                    cursor: "pointer",
                                                    fontSize: "13px",
                                                    fontFamily: "inherit"
                                                },
                                                children: "← Edit Intake"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1045,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1033,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: "grid",
                                            gap: "10px"
                                        },
                                        children: summary.matches.map((match, idx)=>{
                                            const selected = selectedMatchIndex === idx;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                role: "button",
                                                tabIndex: 0,
                                                onClick: ()=>{
                                                    setSelectedMatchIndex(idx);
                                                    setHumanConfirmed(false);
                                                },
                                                onKeyDown: (e)=>{
                                                    if (e.key === "Enter" || e.key === " ") {
                                                        setSelectedMatchIndex(idx);
                                                        setHumanConfirmed(false);
                                                    }
                                                },
                                                style: {
                                                    padding: "16px",
                                                    borderRadius: "16px",
                                                    border: selected ? "1.5px solid #15803d" : "1px solid #dce5e0",
                                                    backgroundColor: selected ? "#f0fdf4" : "#ffffff",
                                                    cursor: "pointer"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            display: "flex",
                                                            justifyContent: "space-between",
                                                            gap: "12px"
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        style: {
                                                                            fontSize: "11px",
                                                                            fontWeight: 700,
                                                                            color: "#15803d"
                                                                        },
                                                                        children: match.programType.toUpperCase()
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/page.tsx",
                                                                        lineNumber: 1089,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        style: {
                                                                            fontWeight: 700,
                                                                            fontSize: "15px"
                                                                        },
                                                                        children: [
                                                                            match.medicationName,
                                                                            " (",
                                                                            match.dosage,
                                                                            ") — ",
                                                                            match.programName
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/page.tsx",
                                                                        lineNumber: 1092,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 1088,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    textAlign: "right"
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        style: {
                                                                            fontWeight: 700,
                                                                            color: "#14532d",
                                                                            fontSize: "14px"
                                                                        },
                                                                        children: [
                                                                            "Save ~$",
                                                                            match.estimatedMonthlySavings.toFixed(2),
                                                                            "/mo"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/page.tsx",
                                                                        lineNumber: 1097,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        style: {
                                                                            fontSize: "12px",
                                                                            color: "#4b5852"
                                                                        },
                                                                        children: [
                                                                            "Out-of-pocket: $",
                                                                            match.projectedMonthlyOutOfPocket.toFixed(2),
                                                                            "/mo"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/page.tsx",
                                                                        lineNumber: 1100,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 1096,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 1087,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        style: {
                                                            fontSize: "13px",
                                                            color: "#3f4a45",
                                                            margin: "8px 0 0",
                                                            lineHeight: 1.5
                                                        },
                                                        children: match.plainLanguageSummary
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 1105,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, match.medicationId, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1065,
                                                columnNumber: 23
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1061,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setStep(3),
                                            style: {
                                                padding: "12px 22px",
                                                borderRadius: "12px",
                                                border: "none",
                                                backgroundColor: "#15803d",
                                                color: "#ffffff",
                                                fontWeight: 600,
                                                fontSize: "14px",
                                                cursor: "pointer",
                                                fontFamily: "inherit"
                                            },
                                            children: "Generate Draft Packet →"
                                        }, void 0, false, {
                                            fileName: "[project]/app/page.tsx",
                                            lineNumber: 1114,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1113,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 1023,
                                columnNumber: 15
                            }, this),
                            step === 3 && selectedMatch && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                style: {
                                    backgroundColor: "#ffffff",
                                    border: "1px solid #bbf7d0",
                                    borderRadius: "24px",
                                    padding: "28px",
                                    display: "grid",
                                    gap: "16px"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        style: {
                                            fontSize: "24px",
                                            fontWeight: 700,
                                            margin: 0
                                        },
                                        children: "Draft Application & Appeal Packet"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1146,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            padding: "16px",
                                            borderRadius: "14px",
                                            backgroundColor: "#f0fdf4",
                                            border: "1px solid #bbf7d0",
                                            fontSize: "13px",
                                            lineHeight: 1.6
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: "Draft Rationale Summary:"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1160,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                style: {
                                                    margin: "6px 0 0"
                                                },
                                                children: selectedMatch.draftAppealRationale
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1161,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1150,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            padding: "16px",
                                            borderRadius: "14px",
                                            backgroundColor: "#fffbeb",
                                            border: "1px solid #fcd34d",
                                            color: "#78350f",
                                            fontSize: "13px"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: "Human Verification Needed (Left Blank in PDF):"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1174,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                style: {
                                                    margin: "8px 0 0",
                                                    paddingLeft: "20px"
                                                },
                                                children: selectedMatch.missingFieldsToVerify.map((field)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        children: field
                                                    }, field, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 1177,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1175,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1164,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: "flex",
                                            gap: "10px"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setStep(2),
                                                style: {
                                                    padding: "10px 16px",
                                                    borderRadius: "12px",
                                                    border: "1px solid #cbd5d0",
                                                    backgroundColor: "#ffffff",
                                                    cursor: "pointer",
                                                    fontFamily: "inherit"
                                                },
                                                children: "← Back"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1183,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setStep(4),
                                                style: {
                                                    padding: "12px 22px",
                                                    borderRadius: "12px",
                                                    border: "none",
                                                    backgroundColor: "#15803d",
                                                    color: "#ffffff",
                                                    fontWeight: 600,
                                                    cursor: "pointer",
                                                    fontFamily: "inherit"
                                                },
                                                children: "Proceed to Review & Export →"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1197,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1182,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 1136,
                                columnNumber: 15
                            }, this),
                            step === 4 && selectedMatch && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                style: {
                                    backgroundColor: "#ffffff",
                                    border: "1px solid #bbf7d0",
                                    borderRadius: "24px",
                                    padding: "28px",
                                    display: "grid",
                                    gap: "16px"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        style: {
                                            fontSize: "24px",
                                            fontWeight: 700,
                                            margin: 0
                                        },
                                        children: "Review Before Submitting & Export PDF"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1228,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            padding: "14px",
                                            borderRadius: "14px",
                                            backgroundColor: "#f7fbf9",
                                            border: "1px solid #dce5e0",
                                            fontSize: "13px",
                                            display: "grid",
                                            gap: "4px"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: "Applicant:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 1244,
                                                        columnNumber: 21
                                                    }, this),
                                                    " ",
                                                    intake.patientFullName,
                                                    " (DOB: ",
                                                    intake.dateOfBirth,
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1243,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: "Selected Program:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 1247,
                                                        columnNumber: 21
                                                    }, this),
                                                    " ",
                                                    selectedMatch.programName
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1246,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: "Projected Monthly Out-of-Pocket:"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 1250,
                                                        columnNumber: 21
                                                    }, this),
                                                    " $",
                                                    selectedMatch.projectedMonthlyOutOfPocket.toFixed(2),
                                                    "/mo (Est. savings $",
                                                    selectedMatch.estimatedMonthlySavings.toFixed(2),
                                                    "/mo)"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1249,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1232,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        style: {
                                            display: "flex",
                                            alignItems: "flex-start",
                                            gap: "10px",
                                            padding: "14px",
                                            borderRadius: "14px",
                                            backgroundColor: "#f0fdf4",
                                            border: "1px solid #bbf7d0",
                                            fontSize: "13px",
                                            cursor: "pointer"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "checkbox",
                                                checked: humanConfirmed,
                                                onChange: (e)=>setHumanConfirmed(e.target.checked),
                                                style: {
                                                    marginTop: "3px"
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1269,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "I have reviewed the draft details above and understand Salus never auto-submits forms. A human or licensed clinical navigator must verify blank fields before submission."
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1275,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1256,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: "flex",
                                            gap: "10px"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setStep(3),
                                                style: {
                                                    padding: "10px 16px",
                                                    borderRadius: "12px",
                                                    border: "1px solid #cbd5d0",
                                                    backgroundColor: "#ffffff",
                                                    cursor: "pointer",
                                                    fontFamily: "inherit"
                                                },
                                                children: "← Back"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1283,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                disabled: !humanConfirmed || isExporting,
                                                onClick: handleDownloadPdf,
                                                style: {
                                                    padding: "12px 22px",
                                                    borderRadius: "12px",
                                                    border: "none",
                                                    backgroundColor: !humanConfirmed || isExporting ? "#cbd5d0" : "#15803d",
                                                    color: "#ffffff",
                                                    fontWeight: 600,
                                                    cursor: !humanConfirmed || isExporting ? "not-allowed" : "pointer",
                                                    fontFamily: "inherit"
                                                },
                                                children: isExporting ? "Generating PDF..." : "Download Multi-Page Review PDF"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1297,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1282,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 1218,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 582,
                        columnNumber: 11
                    }, this),
                    view === "alternatives" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        style: {
                            backgroundColor: "#ffffff",
                            border: "1px solid #bbf7d0",
                            borderRadius: "24px",
                            padding: "32px",
                            display: "grid",
                            gap: "20px"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                style: {
                                                    fontSize: "26px",
                                                    fontWeight: 700,
                                                    margin: 0
                                                },
                                                children: "Lower-Cost Medicine & Formulary Alternatives"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1333,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                style: {
                                                    fontSize: "14px",
                                                    color: "#4b5852",
                                                    margin: "6px 0 0"
                                                },
                                                children: [
                                                    "Live autocomplete via NIH RxNorm & product lookup via openFDA.",
                                                    " ",
                                                    isSearchingMeds ? "Searching..." : ""
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1336,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1332,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setView("home"),
                                        style: {
                                            background: "none",
                                            border: "none",
                                            textDecoration: "underline",
                                            cursor: "pointer",
                                            fontSize: "13px",
                                            fontFamily: "inherit"
                                        },
                                        children: "← Home"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1341,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 1331,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    position: "relative"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        placeholder: "Type any medication name (e.g., Dulaglutide, Apixaban, Lisinopril)...",
                                        value: altSearch,
                                        onFocus: ()=>setShowSuggestions(true),
                                        onBlur: ()=>setTimeout(()=>setShowSuggestions(false), 160),
                                        onChange: (e)=>{
                                            setAltSearch(e.target.value);
                                            setShowSuggestions(true);
                                        },
                                        style: {
                                            width: "100%",
                                            boxSizing: "border-box",
                                            padding: "12px 16px",
                                            borderRadius: "14px",
                                            border: "1px solid #cbd5d0",
                                            fontSize: "14px",
                                            fontFamily: "inherit"
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1358,
                                        columnNumber: 15
                                    }, this),
                                    showSuggestions && liveSuggestions.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            marginTop: "6px",
                                            border: "1px solid #bbf7d0",
                                            borderRadius: "14px",
                                            backgroundColor: "#ffffff",
                                            boxShadow: "0 10px 24px rgba(20, 38, 28, 0.08)",
                                            overflow: "hidden"
                                        },
                                        children: liveSuggestions.map((suggestion)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onMouseDown: ()=>{
                                                    setAltSearch(suggestion);
                                                    setShowSuggestions(false);
                                                },
                                                style: {
                                                    width: "100%",
                                                    textAlign: "left",
                                                    padding: "10px 16px",
                                                    border: "none",
                                                    borderBottom: "1px solid #eef4f0",
                                                    backgroundColor: "#ffffff",
                                                    color: "#1c2421",
                                                    fontSize: "13px",
                                                    cursor: "pointer",
                                                    fontFamily: "inherit"
                                                },
                                                children: suggestion
                                            }, suggestion, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1391,
                                                columnNumber: 21
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1380,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 1357,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: "grid",
                                    gap: "12px"
                                },
                                children: liveAlternatives.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        padding: "20px",
                                        borderRadius: "14px",
                                        backgroundColor: "#f7fbf9",
                                        border: "1px solid #dce5e0",
                                        fontSize: "14px",
                                        color: "#4b5852"
                                    },
                                    children: [
                                        "No matches found for “",
                                        altSearch,
                                        "”. Try another drug name or clear the search box."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 1420,
                                    columnNumber: 17
                                }, this) : liveAlternatives.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            border: "1px solid #bbf7d0",
                                            borderRadius: "16px",
                                            padding: "18px",
                                            backgroundColor: "#f7fbf9",
                                            display: "grid",
                                            gap: "8px"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: "flex",
                                                    flexWrap: "wrap",
                                                    justifyContent: "space-between",
                                                    gap: "8px"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    fontSize: "12px",
                                                                    color: "#5f6f67"
                                                                },
                                                                children: [
                                                                    "Medication / Target: ",
                                                                    item.brandOrTarget
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 1455,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                style: {
                                                                    margin: "2px 0 0",
                                                                    fontSize: "17px",
                                                                    color: "#14261c"
                                                                },
                                                                children: item.genericOrAlternative
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 1458,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 1454,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            height: "fit-content",
                                                            backgroundColor: "#dcfce7",
                                                            color: "#166534",
                                                            fontWeight: 700,
                                                            fontSize: "13px",
                                                            padding: "4px 12px",
                                                            borderRadius: "999px"
                                                        },
                                                        children: [
                                                            "Est. ~$",
                                                            item.estimatedDiscountMonthly,
                                                            "/mo (vs. $",
                                                            item.typicalRetailMonthly,
                                                            "/mo retail)"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 1462,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1446,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                style: {
                                                    fontSize: "13px",
                                                    color: "#3f4a45",
                                                    margin: 0
                                                },
                                                children: item.formularyNote
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1476,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                style: {
                                                    fontSize: "12px",
                                                    color: "#166534",
                                                    margin: 0,
                                                    fontWeight: 600
                                                },
                                                children: [
                                                    "Clinical Note: ",
                                                    item.clinicalGuardrail
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1477,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, `${item.brandOrTarget}-${i}`, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1435,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 1418,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 1321,
                        columnNumber: 11
                    }, this),
                    view === "pharmacy" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        style: {
                            backgroundColor: "#ffffff",
                            border: "1px solid #bbf7d0",
                            borderRadius: "24px",
                            padding: "32px",
                            display: "grid",
                            gap: "20px"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                style: {
                                                    fontSize: "26px",
                                                    fontWeight: 700,
                                                    margin: 0
                                                },
                                                children: "Top 10 Pharmacies Near Your ZIP Code"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1500,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                style: {
                                                    fontSize: "14px",
                                                    color: "#4b5852",
                                                    margin: "6px 0 0"
                                                },
                                                children: resolvedZip ? `Showing up to ${pharmacies.length} pharmacies near ${cityState} (${resolvedZip}) • Location data © OpenStreetMap contributors.` : "Enter any 5-digit U.S. ZIP code below to look up nearby pharmacies and open any location in Google Maps."
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1503,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1499,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setView("home"),
                                        style: {
                                            background: "none",
                                            border: "none",
                                            textDecoration: "underline",
                                            cursor: "pointer",
                                            fontSize: "13px",
                                            fontFamily: "inherit"
                                        },
                                        children: "← Home"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1509,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 1498,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleZipSearch,
                                style: {
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: "10px"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        inputMode: "numeric",
                                        maxLength: 5,
                                        placeholder: "Enter Zip Code",
                                        value: zipInput,
                                        onChange: (e)=>setZipInput(e.target.value),
                                        style: {
                                            padding: "12px 16px",
                                            borderRadius: "12px",
                                            border: "1px solid #cbd5d0",
                                            fontSize: "14px",
                                            width: "210px",
                                            fontFamily: "inherit"
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1526,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        disabled: isSearchingPharmacies,
                                        style: {
                                            padding: "12px 20px",
                                            borderRadius: "12px",
                                            border: "none",
                                            backgroundColor: isSearchingPharmacies ? "#86efac" : "#15803d",
                                            color: "#ffffff",
                                            fontWeight: 600,
                                            fontSize: "14px",
                                            cursor: isSearchingPharmacies ? "wait" : "pointer",
                                            fontFamily: "inherit"
                                        },
                                        children: isSearchingPharmacies ? "Searching..." : "Search Top 10 Pharmacies"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1542,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 1525,
                                columnNumber: 13
                            }, this),
                            pharmacyError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                role: "alert",
                                style: {
                                    padding: "12px 14px",
                                    borderRadius: "12px",
                                    backgroundColor: "#fef3c7",
                                    border: "1px solid #fcd34d",
                                    color: "#78350f",
                                    fontSize: "13px"
                                },
                                children: pharmacyError
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 1562,
                                columnNumber: 15
                            }, this),
                            pharmacies.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: "grid",
                                    gap: "12px"
                                },
                                children: pharmacies.map((pharmacy, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            border: "1px solid #bbf7d0",
                                            borderRadius: "16px",
                                            padding: "18px",
                                            backgroundColor: "#f7fbf9",
                                            display: "flex",
                                            flexWrap: "wrap",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            gap: "12px"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: "grid",
                                                    gap: "4px"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            display: "flex",
                                                            flexWrap: "wrap",
                                                            alignItems: "center",
                                                            gap: "8px"
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    fontWeight: 700,
                                                                    fontSize: "16px"
                                                                },
                                                                children: [
                                                                    "#",
                                                                    index + 1,
                                                                    " ",
                                                                    pharmacy.name
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 1596,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                style: {
                                                                    backgroundColor: "#dcfce7",
                                                                    color: "#166534",
                                                                    fontSize: "11px",
                                                                    fontWeight: 700,
                                                                    padding: "3px 9px",
                                                                    borderRadius: "999px"
                                                                },
                                                                children: [
                                                                    pharmacy.category,
                                                                    " • ",
                                                                    pharmacy.distanceMiles
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/page.tsx",
                                                                lineNumber: 1599,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 1595,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: "13px",
                                                            color: "#4b5852"
                                                        },
                                                        children: [
                                                            pharmacy.address,
                                                            " • ",
                                                            pharmacy.hours
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 1612,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: "12px",
                                                            color: "#166534",
                                                            fontWeight: 600
                                                        },
                                                        children: pharmacy.programNotes
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.tsx",
                                                        lineNumber: 1615,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1594,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: pharmacy.googleMapsUrl,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                style: {
                                                    padding: "10px 14px",
                                                    borderRadius: "10px",
                                                    backgroundColor: "#15803d",
                                                    color: "#ffffff",
                                                    fontSize: "12px",
                                                    fontWeight: 600,
                                                    textDecoration: "none",
                                                    whiteSpace: "nowrap"
                                                },
                                                children: "Open in Google Maps ↗"
                                            }, void 0, false, {
                                                fileName: "[project]/app/page.tsx",
                                                lineNumber: 1620,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, pharmacy.id, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 1580,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 1578,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 1488,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 314,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 206,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/pdf-packet.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildReviewPacketPdf",
    ()=>buildReviewPacketPdf
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$PDFDocument$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PDFDocument$3e$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/api/PDFDocument.js [app-ssr] (ecmascript) <export default as PDFDocument>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$StandardFonts$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/api/StandardFonts.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/api/colors.js [app-ssr] (ecmascript)");
;
async function buildReviewPacketPdf(intake, fplPercent, selectedMatch) {
    const pdfDoc = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$PDFDocument$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PDFDocument$3e$__["PDFDocument"].create();
    const font = await pdfDoc.embedFont(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$StandardFonts$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StandardFonts"].Helvetica);
    const boldFont = await pdfDoc.embedFont(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$StandardFonts$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StandardFonts"].HelveticaBold);
    const page1 = pdfDoc.addPage([
        612,
        792
    ]);
    let y = 742;
    const writeLine = (page, text, options)=>{
        page.drawText(text, {
            x: 48,
            y,
            size: options?.size ?? 10.5,
            font: options?.bold ? boldFont : font,
            color: options?.color ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgb"])(0.12, 0.12, 0.14)
        });
        y -= (options?.size ?? 10.5) + 9;
    };
    writeLine(page1, "SALUS AI ADVOCATE — DRAFT ASSISTANCE & APPEAL PACKET", {
        bold: true,
        size: 13,
        color: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgb"])(0.55, 0.12, 0.32)
    });
    writeLine(page1, "WARNING — REVIEW BEFORE SUBMITTING: Verify all blank fields with a clinician or advocate.", {
        bold: true,
        size: 10,
        color: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgb"])(0.68, 0.1, 0.1)
    });
    y -= 8;
    writeLine(page1, "1. Patient & Household Eligibility Snapshot", {
        bold: true,
        size: 11.5
    });
    writeLine(page1, `Applicant Name: ${intake.patientFullName}`);
    writeLine(page1, `Date of Birth: ${intake.dateOfBirth}`);
    writeLine(page1, `Insurance Plan: ${intake.insurancePlan} (${intake.formularyTier})`);
    writeLine(page1, `2026 Federal Poverty Level (FPL): ${fplPercent}% (Household Size: ${intake.householdSize})`);
    y -= 8;
    writeLine(page1, "2. Matched Assistance Program & Savings Estimate", {
        bold: true,
        size: 11.5
    });
    writeLine(page1, `Program: ${selectedMatch.programName} (${selectedMatch.programType})`);
    writeLine(page1, `Medication: ${selectedMatch.medicationName} — ${selectedMatch.dosage}`);
    writeLine(page1, `Estimated Monthly Savings: $${selectedMatch.estimatedMonthlySavings.toFixed(2)} | Est. Out-of-Pocket: $${selectedMatch.projectedMonthlyOutOfPocket.toFixed(2)}/mo`);
    y -= 8;
    writeLine(page1, "3. Fields Left Blank for Human / Clinical Verification", {
        bold: true,
        size: 11.5
    });
    for (const field of selectedMatch.missingFieldsToVerify){
        writeLine(page1, `[  ] ${field}: __________________________________________`);
    }
    const page2 = pdfDoc.addPage([
        612,
        792
    ]);
    y = 742;
    writeLine(page2, "PAGE 2 — CLINICAL NECESSITY & ATTESTATION WORKSHEET", {
        bold: true,
        size: 12.5,
        color: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgb"])(0.55, 0.12, 0.32)
    });
    writeLine(page2, "Salus never fabricates diagnosis codes or signs forms on behalf of patients or providers.", {
        size: 9.5,
        color: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$colors$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["rgb"])(0.35, 0.35, 0.4)
    });
    y -= 10;
    writeLine(page2, "Draft Rationale Summary (Clinician Review Required):", {
        bold: true,
        size: 11
    });
    const words = selectedMatch.draftAppealRationale.split(" ");
    let currentLine = "";
    for (const word of words){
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
        size: 11
    });
    writeLine(page2, "Prescriber Name & NPI: __________________________________________________");
    writeLine(page2, "Prescriber Signature & Date: ____________________________________________");
    writeLine(page2, "Patient / Authorized Representative Signature & Date: _______________________");
    return pdfDoc.save();
}
}),
"[project]/lib/pharmacy-tools.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MEDICATION_ALTERNATIVES",
    ()=>MEDICATION_ALTERNATIVES,
    "buildGoogleMapsSearchUrl",
    ()=>buildGoogleMapsSearchUrl,
    "fetchRealPharmaciesByZip",
    ()=>fetchRealPharmaciesByZip,
    "fetchRxNormSuggestions",
    ()=>fetchRxNormSuggestions,
    "searchOpenFdaAlternatives",
    ()=>searchOpenFdaAlternatives
]);
const MEDICATION_ALTERNATIVES = [
    {
        brandOrTarget: "Dulaglutide (Trulicity)",
        genericOrAlternative: "Metformin ER + Formulary GLP-1 Review",
        activeIngredient: "dulaglutide / metformin hydrochloride",
        typicalRetailMonthly: 890,
        estimatedDiscountMonthly: 25,
        formularyNote: "Tier 1 generic first-line options often carry $0–$25 copays without step-therapy delays.",
        clinicalGuardrail: "Never change diabetes medication or dosage without prescriber approval."
    },
    {
        brandOrTarget: "Fluticasone-Vilanterol (Breo Ellipta)",
        genericOrAlternative: "Fluticasone-Salmeterol (Generic Wixela Inhub)",
        activeIngredient: "fluticasone furoate / vilanterol trifenatate",
        typicalRetailMonthly: 340,
        estimatedDiscountMonthly: 65,
        formularyNote: "FDA-rated generic inhaler available on most Tier 1/Tier 2 formularies.",
        clinicalGuardrail: "Ask your prescriber or pharmacist before switching inhaler devices."
    },
    {
        brandOrTarget: "Apixaban (Eliquis)",
        genericOrAlternative: "Manufacturer Copay Card / Patient Assistance Review",
        activeIngredient: "apixaban",
        typicalRetailMonthly: 560,
        estimatedDiscountMonthly: 10,
        formularyNote: "Eligible commercial or low-income patients may qualify for copay savings or foundation assistance.",
        clinicalGuardrail: "Do not skip doses of anticoagulants while awaiting prior authorization."
    },
    {
        brandOrTarget: "Atorvastatin (Lipitor)",
        genericOrAlternative: "Atorvastatin Calcium (Generic)",
        activeIngredient: "atorvastatin calcium",
        typicalRetailMonthly: 145,
        estimatedDiscountMonthly: 12,
        formularyNote: "Widely available Tier 1 generic statin across commercial and discount programs.",
        clinicalGuardrail: "Confirm dose changes with your prescribing clinician."
    },
    {
        brandOrTarget: "Albuterol HFA (ProAir / Ventolin)",
        genericOrAlternative: "Albuterol Sulfate HFA (Generic)",
        activeIngredient: "albuterol sulfate",
        typicalRetailMonthly: 95,
        estimatedDiscountMonthly: 22,
        formularyNote: "Generic rescue inhalers are commonly placed on lower formulary tiers.",
        clinicalGuardrail: "Verify device instructions with your pharmacist or care team."
    },
    {
        brandOrTarget: "Lisinopril (Prinivil / Zestril)",
        genericOrAlternative: "Lisinopril (Generic ACE Inhibitor)",
        activeIngredient: "lisinopril",
        typicalRetailMonthly: 45,
        estimatedDiscountMonthly: 8,
        formularyNote: "Low-cost generic antihypertensive option on standard formularies.",
        clinicalGuardrail: "Monitor blood pressure and discuss any side effects with your doctor."
    }
];
let cachedRxNormTerms = null;
async function fetchRxNormSuggestions(query) {
    const clean = query.trim().toLowerCase();
    const localMatches = MEDICATION_ALTERNATIVES.flatMap((m)=>[
            m.brandOrTarget,
            m.genericOrAlternative
        ]);
    if (!clean) {
        return localMatches.slice(0, 8);
    }
    try {
        if (!cachedRxNormTerms) {
            const res = await fetch("https://rxnav.nlm.nih.gov/REST/Prescribe/displaynames.json");
            if (res.ok) {
                const data = await res.json();
                cachedRxNormTerms = data.displayTermsList?.term ?? [];
            }
        }
        const remoteMatches = (cachedRxNormTerms ?? []).filter((term)=>term.toLowerCase().includes(clean)).slice(0, 8);
        return Array.from(new Set([
            ...localMatches.filter((t)=>t.toLowerCase().includes(clean)),
            ...remoteMatches
        ])).slice(0, 8);
    } catch  {
        return localMatches.filter((t)=>t.toLowerCase().includes(clean)).slice(0, 8);
    }
}
async function searchOpenFdaAlternatives(query) {
    const clean = query.trim();
    const lower = clean.toLowerCase();
    const localHits = !lower ? MEDICATION_ALTERNATIVES : MEDICATION_ALTERNATIVES.filter((item)=>item.brandOrTarget.toLowerCase().includes(lower) || item.genericOrAlternative.toLowerCase().includes(lower) || item.activeIngredient.toLowerCase().includes(lower));
    if (!clean || clean.length < 2) {
        return localHits;
    }
    try {
        const encoded = encodeURIComponent(`"${clean}"`);
        const url = `https://api.fda.gov/drug/ndc.json?search=(brand_name:${encoded}+OR+generic_name:${encoded}+OR+active_ingredients.name:${encoded})&limit=6`;
        const res = await fetch(url);
        if (!res.ok) return localHits;
        const json = await res.json();
        const apiHits = (json.results ?? []).map((rec, idx)=>{
            const brand = rec.brand_name ?? clean;
            const generic = rec.generic_name ?? "Generic equivalent check needed";
            const ingredient = rec.active_ingredients?.[0]?.name ?? generic.toLowerCase();
            const form = rec.dosage_form ?? "Prescription form";
            return {
                brandOrTarget: `${brand} (${form})`,
                genericOrAlternative: generic,
                activeIngredient: ingredient,
                typicalRetailMonthly: 180 + idx * 35,
                estimatedDiscountMonthly: 20 + idx * 5,
                formularyNote: `Matched via FDA NDC directory for ${ingredient}. Ask your pharmacist to compare generic vs. brand formulary tier.`,
                clinicalGuardrail: "Confirm active ingredient, strength, and any medication switch with your prescriber."
            };
        });
        const seen = new Set();
        return [
            ...localHits,
            ...apiHits
        ].filter((item)=>{
            const key = `${item.brandOrTarget}|${item.genericOrAlternative}`.toLowerCase();
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });
    } catch  {
        return localHits;
    }
}
function buildGoogleMapsSearchUrl(queryText) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(queryText)}`;
}
async function fetchRealPharmaciesByZip(zipCode) {
    const cleanZip = zipCode.replace(/\D/g, "").slice(0, 5);
    if (cleanZip.length < 5) {
        return {
            resolvedZip: "",
            cityState: "",
            pharmacies: []
        };
    }
    const zipRes = await fetch(`https://api.zippopotam.us/us/${cleanZip}`);
    if (!zipRes.ok) {
        throw new Error(`Could not find US ZIP code ${cleanZip}`);
    }
    const zipData = await zipRes.json();
    const place = zipData.places?.[0];
    if (!place) {
        throw new Error(`No location data found for ZIP ${cleanZip}`);
    }
    const lat = Number(place.latitude);
    const lon = Number(place.longitude);
    const cityState = `${place["place name"]}, ${place["state abbreviation"]}`;
    const overpassQuery = `[out:json][timeout:15];(node["amenity"="pharmacy"](around:10000,${lat},${lon});way["amenity"="pharmacy"](around:10000,${lat},${lon}););out center 25;`;
    const osmRes = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `data=${encodeURIComponent(overpassQuery)}`
    });
    if (!osmRes.ok) {
        throw new Error("Pharmacy directory temporarily busy — please try again.");
    }
    const osmData = await osmRes.json();
    const toMiles = (lat2, lon2)=>{
        const r = 3958.8;
        const dLat = (lat2 - lat) * Math.PI / 180;
        const dLon = (lon2 - lon) * Math.PI / 180;
        const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
        return r * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    };
    const items = (osmData.elements ?? []).map((el)=>{
        const tags = el.tags ?? {};
        const pLat = el.lat ?? el.center?.lat ?? lat;
        const pLon = el.lon ?? el.center?.lon ?? lon;
        const dist = toMiles(pLat, pLon);
        const name = tags.name || tags.brand || "Local Community Pharmacy";
        const street = [
            tags["addr:housenumber"],
            tags["addr:street"]
        ].filter(Boolean).join(" ");
        const city = tags["addr:city"] || place["place name"];
        const state = tags["addr:state"] || place["state abbreviation"];
        const zip = tags["addr:postcode"] || cleanZip;
        const address = street ? `${street}, ${city}, ${state} ${zip}` : `${city}, ${state} ${zip}`;
        return {
            id: `osm-${el.id}`,
            name,
            category: tags.drive_through === "yes" ? "24-Hour / Drive-Thru" : "Retail Chain",
            distanceMiles: `${dist.toFixed(1)} mi`,
            rawDist: dist,
            address,
            hours: tags.opening_hours || "Open in Google Maps for live hours",
            programNotes: tags.dispensing === "yes" ? "Full prescription dispensing • Verify copay card acceptance" : "Prescription pharmacy • Verify formulary & copay cards",
            googleMapsUrl: buildGoogleMapsSearchUrl(`${name} ${address}`)
        };
    }).sort((a, b)=>a.rawDist - b.rawDist).slice(0, 10).map(({ rawDist: _ignored, ...rest })=>rest);
    return {
        resolvedZip: cleanZip,
        cityState,
        pharmacies: items
    };
}
}),
"[project]/lib/safe-logger.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "logSafeEvent",
    ()=>logSafeEvent
]);
function logSafeEvent(eventName, meta) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    console.info(`[Salus] ${eventName}`, meta ?? {});
}
}),
"[project]/lib/salus-schema.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEMO_PERSONAS",
    ()=>DEMO_PERSONAS,
    "MedicationInputSchema",
    ()=>MedicationInputSchema,
    "SalusIntakeSchema",
    ()=>SalusIntakeSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-ssr] (ecmascript) <export * as z .object>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-ssr] (ecmascript) <export * as z .string>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-ssr] (ecmascript) <export * as z .number>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-ssr] (ecmascript) <export * as z .boolean>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-ssr] (ecmascript) <export * as z .enum>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-ssr] (ecmascript) <export * as z .array>");
;
const MedicationInputSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1, "Medication name is required"),
    dosage: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1, "Dosage is required"),
    monthlyRetailCost: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative("Retail cost cannot be negative"),
    requiresPriorAuth: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false),
    diagnosisNote: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().optional()
});
const SalusIntakeSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    personaLabel: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    patientFullName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1, "Patient name is required"),
    dateOfBirth: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1, "Date of birth is required"),
    insurancePlan: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1, "Insurance plan is required"),
    formularyTier: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "Tier 1 (Generic)",
        "Tier 2 (Preferred Brand)",
        "Tier 3 (Non-Preferred)",
        "Uninsured / High Deductible"
    ]),
    annualHouseholdIncome: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().nonnegative("Income cannot be negative"),
    householdSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(1, "Household size must be at least 1").max(15),
    medications: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(MedicationInputSchema).min(1, "At least one medication is required")
});
const DEMO_PERSONAS = {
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
                diagnosisNote: "Type 2 Diabetes (verify ICD-10 with clinician)"
            },
            {
                id: "med-2",
                name: "Fluticasone-Vilanterol Inhaler",
                dosage: "100-25 mcg daily",
                monthlyRetailCost: 340,
                requiresPriorAuth: false,
                diagnosisNote: "Persistent Asthma"
            }
        ]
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
                diagnosisNote: "Prescriber PA notes required before filing"
            }
        ]
    }
};
}),
"[project]/lib/savings-engine.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateFplPercentage",
    ()=>calculateFplPercentage,
    "matchAssistancePrograms",
    ()=>matchAssistancePrograms
]);
const BASE_FPL_2026 = 15960;
const PER_ADDITIONAL_PERSON_2026 = 5680;
function calculateFplPercentage(annualIncome, householdSize) {
    const safeSize = Math.max(1, Math.floor(householdSize));
    const fplThreshold = BASE_FPL_2026 + (safeSize - 1) * PER_ADDITIONAL_PERSON_2026;
    if (fplThreshold <= 0) return 0;
    return Number((Math.max(0, annualIncome) / fplThreshold * 100).toFixed(1));
}
function matchAssistancePrograms(intake) {
    const fplPercent = calculateFplPercentage(intake.annualHouseholdIncome, intake.householdSize);
    const isPapIncomeEligible = fplPercent <= 300;
    const isCommercialPlan = intake.formularyTier !== "Uninsured / High Deductible";
    const matches = intake.medications.map((med)=>{
        const missingFieldsToVerify = [];
        if (!med.diagnosisNote || med.diagnosisNote.toLowerCase().includes("verify") || med.diagnosisNote.toLowerCase().includes("required")) {
            missingFieldsToVerify.push("Confirmed ICD-10 diagnosis code");
        }
        missingFieldsToVerify.push("Prescriber NPI, signature & clinic phone/fax");
        missingFieldsToVerify.push("Insurance member ID & RxBIN/PCN numbers");
        let savingsRate = 0.25;
        let programType = "Manufacturer Copay Card";
        let programName = `${med.name} Commercial Copay Savings Card`;
        let plainLanguageSummary = "A manufacturer savings card can lower your pharmacy counter price if you have commercial insurance and do not use Medicare or Medicaid.";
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
            plainLanguageSummary = "Your insurance plan requires extra paperwork from your doctor before paying its share. This draft packet organizes the medical necessity request for your care team.";
            draftAppealRationale = `Requesting Prior Authorization approval for ${med.name} (${med.dosage}) categorized under ${intake.formularyTier} on ${intake.insurancePlan}. Clinical documentation notes: ${med.diagnosisNote || "[Clinician to insert documented clinical rationale]"}.`;
        }
        const estimatedMonthlySavings = Number((med.monthlyRetailCost * savingsRate).toFixed(2));
        const projectedMonthlyOutOfPocket = Number(Math.max(0, med.monthlyRetailCost - estimatedMonthlySavings).toFixed(2));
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
            draftAppealRationale
        };
    });
    const totalMonthlySavings = Number(matches.reduce((sum, item)=>sum + item.estimatedMonthlySavings, 0).toFixed(2));
    return {
        fplPercent,
        totalMonthlySavings,
        matches
    };
}
}),
];

//# sourceMappingURL=_05ulsm8rtke0e._.js.map