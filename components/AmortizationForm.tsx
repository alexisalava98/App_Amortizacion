'use client';

import { useState } from 'react';
import type { AmortizationMethod, FormValues, FormErrors } from '@/types';
import { formatAmountInput } from '@/lib/formatters';

interface Props {
  values: FormValues;
  errors: FormErrors;
  isLoading: boolean;
  hasResult: boolean;
  hasAnyInput: boolean;
  onChange: (field: keyof FormValues, value: string | AmortizationMethod) => void;
  onGenerate: () => void;
  onReset: () => void;
}

function inputCls(hasError: boolean): string {
  return [
    'w-full px-4 py-2.5 border rounded-lg text-sm',
    'focus:outline-none focus:ring-2 transition-colors bg-white',
    hasError
      ? 'border-red-400 focus:ring-red-200 focus:border-red-500'
      : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500',
  ].join(' ');
}

export default function AmortizationForm({
  values,
  errors,
  isLoading,
  hasResult,
  hasAnyInput,
  onChange,
  onGenerate,
  onReset,
}: Props) {
  const [tooltipOpen, setTooltipOpen] = useState(false);

  function handleAmountChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange('amount', formatAmountInput(e.target.value));
  }

  function handleRateChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange('annualRate', e.target.value);
  }

  function handleTermChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange('termMonths', e.target.value.replace(/[^0-9]/g, ''));
  }

  function handleMethodChange(e: React.ChangeEvent<HTMLSelectElement>) {
    onChange('method', e.target.value as AmortizationMethod);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') onGenerate();
  }

  return (
    <section
      className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8"
      onKeyDown={handleKeyDown}
    >
      <h2 className="text-lg font-semibold text-gray-800 mb-6">Parámetros del Préstamo</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Loan Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Monto del Préstamo
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm select-none pointer-events-none">
              $
            </span>
            <input
              type="text"
              inputMode="decimal"
              value={values.amount}
              onChange={handleAmountChange}
              placeholder="100,000.00"
              className={`${inputCls(!!errors.amount)} pl-7`}
              aria-label="Monto del préstamo en USD"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs select-none pointer-events-none">
              USD
            </span>
          </div>
          {errors.amount && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <span>⚠</span> {errors.amount}
            </p>
          )}
        </div>

        {/* Annual Interest Rate */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Tasa de Interés Anual
          </label>
          <div className="relative">
            <input
              type="number"
              value={values.annualRate}
              onChange={handleRateChange}
              placeholder="12.00"
              step="0.01"
              min="0.01"
              max="99.99"
              className={`${inputCls(!!errors.annualRate)} pr-8`}
              aria-label="Tasa de interés anual en porcentaje"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm select-none pointer-events-none">
              %
            </span>
          </div>
          {errors.annualRate && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <span>⚠</span> {errors.annualRate}
            </p>
          )}
        </div>

        {/* Term */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Plazo del Préstamo
          </label>
          <div className="relative">
            <input
              type="text"
              inputMode="numeric"
              value={values.termMonths}
              onChange={handleTermChange}
              placeholder="36"
              className={`${inputCls(!!errors.termMonths)} pr-16`}
              aria-label="Plazo del préstamo en meses"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs select-none pointer-events-none">
              meses
            </span>
          </div>
          {errors.termMonths && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <span>⚠</span> {errors.termMonths}
            </p>
          )}
          <p className="text-gray-400 text-xs mt-1">Entre 1 y 600 meses</p>
        </div>

        {/* Amortization Method */}
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <label className="text-sm font-medium text-gray-700">Método de Amortización</label>
            {/* Tooltip trigger */}
            <div className="relative">
              <button
                type="button"
                onMouseEnter={() => setTooltipOpen(true)}
                onMouseLeave={() => setTooltipOpen(false)}
                onFocus={() => setTooltipOpen(true)}
                onBlur={() => setTooltipOpen(false)}
                className="w-5 h-5 rounded-full bg-gray-200 hover:bg-blue-100 text-gray-500 hover:text-blue-600 text-xs font-bold flex items-center justify-center transition-colors"
                aria-label="Información sobre los métodos de amortización"
              >
                ?
              </button>

              {tooltipOpen && (
                <div
                  role="tooltip"
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 w-80 bg-gray-900 text-white text-xs rounded-xl shadow-xl p-4 z-20"
                >
                  <p className="font-semibold text-blue-300 mb-1">Francés (cuota fija)</p>
                  <p className="text-gray-300 mb-3 leading-relaxed">
                    La cuota mensual es constante. Al inicio pagas más interés; al final, más capital.
                    Ideal cuando necesitas planificar gastos fijos.
                  </p>
                  <p className="font-semibold text-emerald-300 mb-1">Alemán (capital fijo)</p>
                  <p className="text-gray-300 leading-relaxed">
                    El capital amortizado por cuota es fijo. La cuota decrece mes a mes. Pagas menos
                    intereses en total que con el método francés.
                  </p>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
                </div>
              )}
            </div>
          </div>

          <select
            value={values.method}
            onChange={handleMethodChange}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 transition-colors"
            aria-label="Método de amortización"
          >
            <option value="french">Francés (cuota fija)</option>
            <option value="german">Alemán (capital fijo)</option>
          </select>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <button
          type="button"
          onClick={onGenerate}
          disabled={isLoading}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-8 rounded-xl shadow-sm hover:shadow transition-all text-sm"
        >
          {isLoading ? (
            <>
              <svg
                className="animate-spin h-4 w-4 flex-shrink-0"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Calculando...
            </>
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
              Generar Tabla
            </>
          )}
        </button>

        {(hasResult || hasAnyInput) && (
          <button
            type="button"
            onClick={onReset}
            className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-700 font-semibold py-3 px-8 rounded-xl border border-gray-300 shadow-sm transition-all text-sm"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Limpiar / Nueva Simulación
          </button>
        )}
      </div>
    </section>
  );
}
