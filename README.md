# Loan Desk — Personal Loan Training Simulation

A browser-based, offline training simulation for personal loan agents. Built with vanilla JavaScript, runs from `index.html` on `file://`.

## Getting Started

1. Unzip the project folder
2. Open `index.html` in a web browser (Chrome, Edge, Safari, Firefox)
3. Create your player profile and begin training

**No build step, no server, no internet required.**

## Architecture

### Directories

- **`css/`** — Design tokens, typography, components, screens
- **`js/core/`** — Utility functions, state management, routing
- **`js/engine/`** — Financial math, compliance rules, scoring, portfolio management
- **`js/ui/`** — Components and screen renders
- **`data/`** — Configuration, glossary, compliance rules, case content

### Key Concepts

**Four Meters** (the Ledger):
- **C** (Compliance): 0–100, resets each shift, floor of 80 required to pass
- **T** (Trust): 0–100, moves with empathy and honesty
- **Q** (Book Quality): −100 to +100, settles during Portfolio Aftermath
- **V** (Throughput): 0+, funded volume

**Time Tokens**: Shift budget (typically 10–14) for using tools and asking probes.

**Career Track**: 24 nodes across 7 modules. Unlock next nodes by earning ≥1 star.

**Portfolio Aftermath**: Loans booked 1–3 "months" ago resolve with their true performance, showing the consequences of underwriting decisions.

## Phase 1 Status

Phase 1 (Shell & Plumbing) is **COMPLETE**.

### Acceptance Criteria
- ✅ App opens by double-clicking `index.html` from `file://`
- ✅ Routes change on hash (#/start, #/track, etc.)
- ✅ State persists in localStorage (or in-memory fallback)
- ✅ Storage fallback banner shows when localStorage unavailable
- ✅ DevTools Network tab shows zero requests
- ✅ No ES modules, no fetch(), no transpiler

### What's Implemented
- ✅ All CSS: tokens, base, components, screens
- ✅ Core modules: util, rng, events, store, router
- ✅ UI components: meters, ledger, cards, modals, banners
- ✅ Screen framework: start, track, workstation (stubs)
- ✅ Config system with TODO_SME markers
- ✅ State management with localStorage fallback
- ✅ Hash-based router
- ✅ Responsive design

## Development

### Script Load Order

**Critical**: scripts load in dependency order.

```
Data files
  ↓
Core modules (util → rng → events → store → router)
  ↓
Engine (finance → rules → scoring → portfolio → progression → caseRunner)
  ↓
UI (components → tools → screens)
  ↓
App bootstrap (app.js)
```

### State Management

`Store` is the single source of truth. All changes go through `Store.setState()` or `Store.setIn()`.

```js
STATE = {
  player: { id, name, avatar, createdAt, locale },
  progress: { currentNodeId, nodeResults, unlockedNodes, badges, xp, cultureCardsRead },
  currentShift: { shiftId, caseQueue, meters, ledger, ... },
  currentCase: { caseId, nodeId, tagsAccumulated, ... },
  portfolio: { loans, stats },
  settings: { reducedMotion, sound, textSize, hintsEnabled },
  telemetry: { events }
}
```

### Configuration

Product parameters live in `data/config.js`. SMEs edit only this file for product changes. Never hardcode rates, fees, or thresholds.

Search for `TODO_SME` markers in the codebase for values needing review.

## Testing

Phase 2 introduces `tests.html` with tests for:
- Financial formulas (monthly payment, APR, DTI, etc.)
- Rules engine (violation detection)
- Scoring (meter composition)

Target: ≥60 unit tests across finance, rules, and scoring.

## Next Phases

1. **Phase 2** — Financial engine + tests
2. **Phase 3** — Rules engine + compliance tripwires
3. **Phase 4** — Case runner, workstation, dialogue, tools
4. **Phase 5** — Debrief, portfolio, aftermath, badges
5. **Phase 6** — Content: 22 cases, 12 culture cards, 6 drills, 7 audits
6. **Phase 7** — Polish, accessibility, packaging

---

**Vanilla JavaScript. No build step. No dependencies. Fully offline.**