/* Financial calculations — pure functions, no side effects */

(function (global) {
  'use strict';

  const Finance = {};

  /**
   * Standard amortizing payment formula
   */
  Finance.monthlyPayment = function (principal, annualRate, months) {
    if (months <= 0) throw new Error('months must be > 0');
    const r = annualRate / 12;
    if (r === 0) return principal / months;
    return principal * r / (1 - Math.pow(1 + r, -months));
  };

  /**
   * Full amortization schedule
   */
  Finance.amortize = function (principal, annualRate, months) {
    const pmt = Finance.monthlyPayment(principal, annualRate, months);
    const r = annualRate / 12;
    let bal = principal;
    const rows = [];
    for (let m = 1; m <= months; m++) {
      const interest = bal * r;
      const principalPaid = Math.min(pmt - interest, bal);
      bal = Math.max(0, bal - principalPaid);
      rows.push({ month: m, payment: pmt, interest: interest, principal: principalPaid, balance: bal });
    }
    return rows;
  };

  /**
   * APR from cash flows (bisection to solve NPV)
   */
  Finance.aprFromCashFlows = function (netProceeds, payment, months) {
    const npv = function (monthlyRate) {
      let v = -netProceeds;
      for (let m = 1; m <= months; m++) v += payment / Math.pow(1 + monthlyRate, m);
      return v;
    };
    let lo = 0, hi = 1.0;
    for (let i = 0; i < 200; i++) {
      const mid = (lo + hi) / 2;
      if (npv(mid) > 0) lo = mid; else hi = mid;
    }
    return ((lo + hi) / 2) * 12;
  };

  /**
   * Back-end DTI
   */
  Finance.backEndDTI = function (monthlyDebts, newPayment, grossMonthlyIncome) {
    const total = Object.values(monthlyDebts).reduce(function (a, b) { return a + b; }, 0) + newPayment;
    return total / grossMonthlyIncome;
  };

  /**
   * Residual income
   */
  Finance.residualIncome = function (grossMonthly, taxEstimate, monthlyDebts, newPayment) {
    const debts = Object.values(monthlyDebts).reduce(function (a, b) { return a + b; }, 0) + newPayment;
    return grossMonthly - taxEstimate - debts;
  };

  /**
   * Credit card payoff with minimum payments
   */
  Finance.minPaymentPayoff = function (balance, annualRate, minPct, minFloor) {
    minPct = minPct || 0.02;
    minFloor = minFloor || 25;
    const r = annualRate / 12;
    let bal = balance, months = 0, interestPaid = 0;
    while (bal > 0.01 && months < 1200) {
      const interest = bal * r;
      const pmt = Math.max(bal * minPct, minFloor, interest + 1);
      const principal = Math.min(pmt - interest, bal);
      bal -= principal;
      interestPaid += interest;
      months++;
    }
    return { months: months, interestPaid: interestPaid, totalPaid: balance + interestPaid };
  };

  /**
   * Consolidation comparison
   */
  Finance.compareConsolidation = function (debts, loanApr, loanMonths, originationFeePct) {
    const total = debts.reduce(function (s, d) { return s + d.balance; }, 0);
    const statusQuo = debts.map(function (d) {
      return Finance.minPaymentPayoff(d.balance, d.apr, d.minPct || 0.02, d.minFloor || 25);
    });
    const sqInterest = statusQuo.reduce(function (s, x) { return s + x.interestPaid; }, 0);
    const sqMonths = Math.max.apply(null, statusQuo.map(function (x) { return x.months; }));

    const fee = total * originationFeePct;
    const pmt = Finance.monthlyPayment(total, loanApr, loanMonths);
    const loanInterest = pmt * loanMonths - total;

    return {
      statusQuo: { months: sqMonths, interest: sqInterest, totalPaid: total + sqInterest },
      consolidated: { months: loanMonths, interest: loanInterest + fee, totalPaid: total + loanInterest + fee, monthlyPayment: pmt },
      interestSaved: sqInterest - (loanInterest + fee),
      monthsSaved: sqMonths - loanMonths,
      warning: "This comparison assumes the cards are paid off and stay at zero. If balances rebuild, total debt increases."
    };
  };

  global.Finance = Finance;
})(window);
