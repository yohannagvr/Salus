# AGENTS.md

## 1. Product & Target User
- **Product:** Salus, an AI healthcare advocate web application that eliminates medical debt and delivers instant prescription savings.
- **One-Sentence Pitch:** Salus, An AI advocate that eliminates medical debt and delivers instant savings. 
- **Target Users:** Chronic illness patients, underinsured families, and community health clinic staff navigating insurance prior authorizations, foundation grants, and manufacturer copay cards.
- Problem we solve: Millions of people abandon prescriptions or go into medical debt because navigating insurance prior authorizations, foundation grants, and manufacturer copay cards is an intentionally convoluted bureaucratic maze designed to wear patients down.

## 2. Core User Journey (4-Step Demo Flow)
All UI states and backend endpoints must support this end-to-end demo flow without dead ends:
1. **Intake:** User enters or uploads their prescription list, insurance plan/formulary details, and basic household financial eligibility info (income and household size).
2. **Instant Matching & Savings Calculation:** System cross-references live pharmaceutical assistance databases and displays immediate out-of-pocket savings via manufacturer copay cards, foundation grants, or formulary alternatives.
3. **Autonomous Form Generation:** User selects an assistance program or appeal, and the AI automatically maps patient data to populate complex, multi-page Prior Authorization (PA) appeal forms and Patient Assistance Program (PAP) applications.
4. **Human-in-the-Loop Review & Download:** User reviews the completed, plain-language summary and pre-filled PDF packet, confirms accuracy, and downloads/exports the submission-ready document.

## 3. Must-Have MVP Features (Max 3)
Do not build out-of-scope features (e.g., billing portals, provider messaging, or user auth dashboards) until these three core features are complete:
1. **Prescription & Eligibility Intake Parser:** A streamlined form/upload flow that captures medication names/dosages, insurance tier info, and household income/size to compute Federal Poverty Level (FPL) eligibility.
2. **Assistance & Savings Matching Engine:** A lookup engine that matches the user's inputs against copay card, grant, and formulary rules to surface verified savings options.
3. **Autonomous Multi-Page PDF Form Filler:** An AI-assisted document pipeline that maps structured user data into official multi-page PA appeal or PAP PDF templates and outputs a downloadable packet.

## 4. AI Rules: Should vs. Should Never Do
### What the AI SHOULD Do
- Extract structured medication and insurance fields from unstructured user text or uploaded documents using strict schema validation (e.g., Zod or Pydantic).
- Draft persuasive, clinically accurate Prior Authorization appeal narratives grounded strictly in the user's provided diagnosis and formulary rejection criteria.
- Translate complex insurance and bureaucratic terminology into clear, 6th-to-8th-grade reading level explanations for patients.
- Flag missing required fields or low-confidence extractions for human review before generating final forms.

### What the AI SHOULD NEVER Do
- **Never hallucinate eligibility or financial math:** Do not use an LLM to calculate FPL percentages, copay caps, or dollar savings. Always use deterministic code functions.
- **Never invent clinical or personal facts:** Never fabricate diagnosis codes (ICD-10), prescriber details, or patient income figures to force form completion. Leave unknown fields blank and flag them.
- **Never auto-submit legal or medical forms:** The AI must never submit applications or sign attestations on a user's behalf. Final review and submission belong strictly to the human user.
- **Never provide medical advice:** Do not recommend changing medication dosages or substituting drugs without advising prescriber approval.

## 5. Technical Rules & Strict HIPAA Security Boundaries
Because Salus processes Protected Health Information (PHI) and financial records, all code must enforce these non-negotiable rules:
- **Zero PHI in Logs or Error Trackers:** Never log patient names, dates of birth, prescription lists, insurance IDs, or income details to `console.log`, server logs, or analytics tools. Always redact or sanitize payloads before logging.
- **Data Retention & Ephemeral Processing:** Process uploaded prescriptions, insurance cards, and generated PDFs strictly in memory or client-side browser storage during the prototype phase. Never persist unencrypted PHI to a public database or disk.
- **No Hardcoded Secrets or Real Patient Data:** Never commit API keys, database URLs, or real patient records. Use synthetic, clearly labeled dummy personas (e.g., `Jane Doe`, `DOB: 1900-01-01`) for all seeded presets and tests.
- **Protect Sensitive Files:** Never modify `.env`, `.env.local`, or deployment configuration files without explicit approval.
- **Deterministic PDF Mapping:** Preserve original fillable PDF field names and verify layout integrity so generated forms do not overlap or truncate text.
- **Accessibility & Plain Language:** Keep UI copy at a 6th-to-8th-grade reading level, avoid unexplained insurance jargon, and maintain WCAG AA contrast and keyboard navigation standards.
- **Stack & Commands:** *(Update once initialized, e.g., Next.js + TypeScript + Tailwind)*
  - Dev server: `npm run dev`
  - Typecheck & Lint: `npm run typecheck && npm run lint`
  - Tests: `npm test`

## 6. Definition of Done (Prototype Completion Criteria)
The prototype is complete when all of the following criteria pass:
- [ ] A user can complete all **4 steps of the Core User Journey** from intake to downloading a populated PDF in under 2 minutes without console errors or broken states.
- [ ] One-click **demo persona presets** are available on the intake screen so evaluators can test the full workflow immediately without typing data manually.
- [ ] Eligibility math (FPL %) and savings estimates are 100% deterministic and pass unit tests.
- [ ] Generated multi-page PA/PAP PDFs accurately display mapped user data, leave unverified fields safely blank, and include a clear "Review Before Submitting" warning.
- [ ] Zero PHI appears in browser console logs or network error payloads, and all typechecks and linter checks pass cleanly.
