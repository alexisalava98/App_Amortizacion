import type { LoanParams, AmortizationRow, YearlySummaryItem, AmortizationResult } from '@/types';

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function buildFrenchRows(amount: number, monthlyRate: number, termMonths: number): AmortizationRow[] {
  const rows: AmortizationRow[] = [];
  let balance = amount;

  const payment =
    monthlyRate === 0
      ? amount / termMonths
      : amount *
        (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) /
        (Math.pow(1 + monthlyRate, termMonths) - 1);

  for (let i = 1; i <= termMonths; i++) {
    const interest = round2(balance * monthlyRate);
    const isLast = i === termMonths;
    const principal = isLast ? balance : round2(payment - interest);
    const newBalance = isLast ? 0 : round2(balance - principal);

    rows.push({
      period: i,
      payment: round2(principal + interest),
      principal,
      interest,
      balance: newBalance,
    });

    balance = newBalance;
  }

  return rows;
}

function buildGermanRows(amount: number, monthlyRate: number, termMonths: number): AmortizationRow[] {
  const rows: AmortizationRow[] = [];
  const fixedPrincipal = round2(amount / termMonths);
  let balance = amount;

  for (let i = 1; i <= termMonths; i++) {
    const interest = round2(balance * monthlyRate);
    const isLast = i === termMonths;
    const principal = isLast ? balance : fixedPrincipal;
    const newBalance = isLast ? 0 : round2(balance - principal);

    rows.push({
      period: i,
      payment: round2(principal + interest),
      principal,
      interest,
      balance: newBalance,
    });

    balance = newBalance;
  }

  return rows;
}

function buildYearlySummary(rows: AmortizationRow[]): YearlySummaryItem[] {
  const map = new Map<number, YearlySummaryItem>();

  for (const row of rows) {
    const year = Math.ceil(row.period / 12);
    const existing = map.get(year);

    if (existing) {
      existing.totalPrincipal = round2(existing.totalPrincipal + row.principal);
      existing.totalInterest = round2(existing.totalInterest + row.interest);
      existing.endingBalance = row.balance;
    } else {
      map.set(year, {
        year,
        totalPrincipal: row.principal,
        totalInterest: row.interest,
        endingBalance: row.balance,
      });
    }
  }

  return Array.from(map.values());
}

export function calculateAmortization(params: LoanParams): AmortizationResult {
  const { amount, annualRate, termMonths, method } = params;
  const monthlyRate = annualRate / 12 / 100;

  const rows =
    method === 'french'
      ? buildFrenchRows(amount, monthlyRate, termMonths)
      : buildGermanRows(amount, monthlyRate, termMonths);

  const yearlySummary = buildYearlySummary(rows);

  const totalInterest = round2(rows.reduce((s, r) => s + r.interest, 0));
  const totalPaid = round2(rows.reduce((s, r) => s + r.payment, 0));
  const interestPercentage = round2(totalPaid > 0 ? (totalInterest / totalPaid) * 100 : 0);

  const monthlyPayment = method === 'french' ? (rows[0]?.payment ?? null) : null;
  const minMonthlyPayment = method === 'german' ? (rows[rows.length - 1]?.payment ?? null) : null;
  const maxMonthlyPayment = method === 'german' ? (rows[0]?.payment ?? null) : null;

  return {
    params,
    rows,
    yearlySummary,
    monthlyPayment,
    minMonthlyPayment,
    maxMonthlyPayment,
    totalInterest,
    totalPaid,
    interestPercentage,
  };
}
