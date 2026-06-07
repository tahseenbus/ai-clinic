# MedAssist Portal — Poster Draft

## Introduction & Problem
What to clarify:
- Briefly state the product: a virtual reception / AI assistant for clinics.
- The real-world problem: overloaded front-desk, long waits, fragmented info.
- The target users and context (Iraqi medical clinics, reception staff, patients).

Example:
MedAssist is a virtual reception assistant designed to streamline clinic front-desk operations. Many clinics face long wait times and manual appointment handling; MedAssist reduces administrative burden by letting patients search clinics and doctors, check medicine availability, and create appointments through an AI-driven chat interface.

## Objectives
What to clarify:
- High-level goals (what success looks like).
- Measurable targets where possible (reduce wait time, increase bookings).
- Scope for Phase 1.

Example:
- Provide a conversational interface for booking and information (Phase 1).
- Reduce average check-in time by 30% for simple visits.
- Support clinic discovery, medication checks, and appointment creation with tracking IDs.

## Results
What to clarify:
- Outcomes from demos or early testing (qualitative + quantitative).
- Key metrics to report (tasks completed, average response latency, tracking IDs generated).
- Visuals or callouts you might include on the poster (screenshots, KPI boxes).

Example:
In prototype demos, MedAssist successfully completed appointment creation flows and returned tracking IDs. Example KPIs: 95% success for structured appointment creation, median bot response latency ~400ms (local), and positive reception from clinicians during usability tests.

## Data & Tools
What to clarify:
- Data sources and required schemas (mention `clinics`, `doctors`, `medicines`, `appointments`).
- Tools, frameworks, and integrations used.

Example / Tech stack:
- Frontend: Next.js + Tailwind CSS (UI in `desgin/design.html` and `desgin/DESIGN.md`).
- Backend / DB: Supabase (tables: `clinics`, `doctors`, `medicines`, `appointments`).
- AI: Google Gemini (requires `GEMINI_API_KEY`, `GEMINI_MODEL`).
- Helpers: `lib/supabase.ts`, `lib/geminiTools.ts` (project files).

## Discussion
What to clarify:
- Trade-offs, limitations, and privacy/security considerations (PHI handling).
- UX decisions informed by the design system (calm, humanist medical aesthetic).
- Next steps and open questions.

Example:
MedAssist balances quick conversational flows with data safety by limiting PHI exposure and relying on Supabase RLS for demo roles. The UI follows a "Humanist Medical" design system to reduce cognitive load during high-stakes tasks. Open questions include multi-language support, offline fallbacks, and real-world latency at scale.

## Conclusion
What to clarify:
- Concise summary of impact and readiness.
- A short call-to-action (pilot, evaluation, deployment plan).

Example:
MedAssist demonstrates a practical, deployable first step toward automated clinic reception. With Supabase and Gemini integration, Phase 1 provides reliable appointment creation and information retrieval—ready for an initial pilot in partnered clinics.

## References
- Project README: `README.md` (setup and Phase 1 notes).
- Design system and visuals: `desgin/DESIGN.md`, `desgin/design.html`.
- Implementation: see `lib/supabase.ts`, `lib/geminiTools.ts`, and `app/api/chat/route.ts` for AI/chat wiring.

---

### Instructions for Poster Layout
- Top-left: Title, one-sentence elevator pitch, and product logo.
- Top-right: 3 KPI boxes (Success rate, Avg response latency, Appointments created).
- Middle-left: "Problem" + small persona and user-journey diagram.
- Middle-right: "Solution / Objectives" with bullet icons and a screenshot of the MedAssist chat flow.
- Bottom-left: "Data & Tools" stack with small icons (Next.js, Supabase, Gemini).
- Bottom-right: "Conclusion & References" and contact or pilot call-to-action.

If you want, I can: generate a printable A3-layout version of this poster, convert it to PDF, or design a visual mockup (Figma/HTML). Let me know which option you prefer.