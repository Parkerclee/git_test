/* Configuration — the only file SMEs should edit for product changes */

window.CONFIG = {
  lenderDisplayName: "Meridian Lending",
  currency: "USD",
  locale: "en-US",

  // ---- PRODUCT PARAMETERS: TODO_SME ----
  // Replace every value below from compliance-approved product sheets.
  product: {
    amountMin: 5000,            // TODO_SME
    amountMax: 100000,          // TODO_SME
    termMonthsOptions: [24, 36, 48, 60, 72, 84],  // TODO_SME
    rateType: "fixed",          // TODO_SME  "fixed" | "variable" | "both"
    aprBands: [                 // TODO_SME — used to price offers in-sim
      { minScore: 780, aprLow: 0.0899, aprHigh: 0.1199 },
      { minScore: 720, aprLow: 0.1099, aprHigh: 0.1599 },
      { minScore: 680, aprLow: 0.1499, aprHigh: 0.1999 },
      { minScore: 640, aprLow: 0.1899, aprHigh: 0.2499 },
      { minScore: 0,   aprLow: null,   aprHigh: null }   // no offer
    ],
    originationFeePct: 0.00,    // TODO_SME
    autopayDiscountPct: 0.0025, // TODO_SME
    prepaymentPenalty: false,   // TODO_SME
    fundingDaysTypical: 3,      // TODO_SME
    minCreditScore: 640,        // TODO_SME
    minAnnualIncome: 45000      // TODO_SME
  },

  // ---- UNDERWRITING GUARDRAILS: TODO_SME ----
  dtiCeiling: 0.43,             // TODO_SME back-end DTI above which offers are capped
  paymentToIncomeWarn: 0.15,    // TODO_SME
  residualIncomeFloor: 1200,    // TODO_SME

  // ---- GAME TUNING (safe to adjust freely) ----
  complianceFloor: 80,
  starThresholds: { three: 0.85, two: 0.70, one: 0.55 },
  aftermathDelayShifts: 2,
  chargeOffBenchmark: 0.06,

  // ---- FEATURE FLAGS ----
  features: {
    trainerMode: true,
    freeTextRubrics: true,
    llmGrading: false,          // requires a backend; see Section 15
    soundEffects: true
  }
};
