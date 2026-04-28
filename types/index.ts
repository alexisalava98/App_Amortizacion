export type AmortizationMethod = 'french' | 'german';

export interface LoanParams {
  amount: number;
  annualRate: number;
  termMonths: number;
  method: AmortizationMethod;
}

export interface AmortizationRow {
  period: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export interface YearlySummaryItem {
  year: number;
  totalPrincipal: number;
  totalInterest: number;
  endingBalance: number;
}

export interface AmortizationResult {
  params: LoanParams;
  rows: AmortizationRow[];
  yearlySummary: YearlySummaryItem[];
  monthlyPayment: number | null;
  minMonthlyPayment: number | null;
  maxMonthlyPayment: number | null;
  totalInterest: number;
  totalPaid: number;
  interestPercentage: number;
}

export interface FormValues {
  amount: string;
  annualRate: string;
  termMonths: string;
  method: AmortizationMethod;
}

export interface FormErrors {
  amount?: string;
  annualRate?: string;
  termMonths?: string;
}
