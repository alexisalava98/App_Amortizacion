'use client';

import { useState } from 'react';
import AmortizationForm from '@/components/AmortizationForm';
import AmortizationTable from '@/components/AmortizationTable';
import SummaryCards from '@/components/SummaryCards';
import YearlySummary from '@/components/YearlySummary';
import ExportButtons from '@/components/ExportButtons';
import { calculateAmortization } from '@/lib/amortization';
import { parseAmountInput } from '@/lib/formatters';
import type { AmortizationResult, FormValues, FormErrors, AmortizationMethod } from '@/types';

const DEFAULT_FORM: FormValues = {
  amount: '',
  annualRate: '',
  termMonths: '',
  method: 'french',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  const amount = parseAmountInput(values.amount);
  if (!values.amount || isNaN(amount) || amount <= 0) {
    errors.amount = 'El monto debe ser mayor a 0';
  }

  const rate = parseFloat(values.annualRate);
  if (!values.annualRate || isNaN(rate) || rate <= 0 || rate >= 100) {
    errors.annualRate = 'La tasa debe ser mayor a 0 y menor a 100';
  }

  const term = parseInt(values.termMonths, 10);
  if (!values.termMonths || isNaN(term) || term < 1 || term > 600) {
    errors.termMonths = 'El plazo debe ser entre 1 y 600 meses';
  }

  return errors;
}

export default function Home() {
  const [formValues, setFormValues] = useState<FormValues>(DEFAULT_FORM);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [result, setResult] = useState<AmortizationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function handleFieldChange(field: keyof FormValues, value: string | AmortizationMethod) {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    setResult(null);
    if (field in formErrors) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleGenerate() {
    const errors = validateForm(formValues);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsLoading(true);

    setTimeout(() => {
      const calculated = calculateAmortization({
        amount: parseAmountInput(formValues.amount),
        annualRate: parseFloat(formValues.annualRate),
        termMonths: parseInt(formValues.termMonths, 10),
        method: formValues.method,
      });
      setResult(calculated);
      setIsLoading(false);
    }, 10);
  }

  function handleReset() {
    setFormValues(DEFAULT_FORM);
    setFormErrors({});
    setResult(null);
    setIsLoading(false);
  }

  const hasAnyInput =
    formValues.amount !== '' || formValues.annualRate !== '' || formValues.termMonths !== '';

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-700 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 bg-blue-600 rounded-lg p-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Calculadora de Amortización
              </h1>
              <p className="text-blue-200 text-sm mt-0.5">
                Método Francés (cuota fija) y Alemán (capital fijo)
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 space-y-8">
        <AmortizationForm
          values={formValues}
          errors={formErrors}
          isLoading={isLoading}
          hasResult={result !== null}
          hasAnyInput={hasAnyInput}
          onChange={handleFieldChange}
          onGenerate={handleGenerate}
          onReset={handleReset}
        />

        {result && (
          <>
            <SummaryCards result={result} />
            <ExportButtons result={result} />
            <AmortizationTable rows={result.rows} termMonths={result.params.termMonths} />
            <YearlySummary yearlySummary={result.yearlySummary} />
          </>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-center text-sm text-gray-400">
          Todos los cálculos se realizan localmente en tu navegador — sin servidores, sin datos enviados
        </div>
      </footer>
    </div>
  );
}
