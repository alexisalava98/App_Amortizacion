'use client';

import type { AmortizationResult } from '@/types';
import { formatCurrency, formatPercentage } from '@/lib/formatters';

interface Props {
  result: AmortizationResult;
}

interface CardProps {
  label: string;
  value: string;
  subvalue?: string;
  accentColor: string;
  iconPath: string;
}

function Card({ label, value, subvalue, accentColor, iconPath }: CardProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex flex-col gap-3">
      <div className={`w-10 h-10 rounded-xl ${accentColor} flex items-center justify-center`}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPath} />
        </svg>
      </div>
      <div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
        <p className="text-xl font-bold text-gray-900 mt-0.5 leading-tight">{value}</p>
        {subvalue && <p className="text-xs text-gray-400 mt-1">{subvalue}</p>}
      </div>
    </div>
  );
}

export default function SummaryCards({ result }: Props) {
  const {
    params,
    monthlyPayment,
    minMonthlyPayment,
    maxMonthlyPayment,
    totalInterest,
    totalPaid,
    interestPercentage,
  } = result;

  const isFrench = params.method === 'french';

  const paymentValue = isFrench
    ? formatCurrency(monthlyPayment ?? 0)
    : `${formatCurrency(minMonthlyPayment ?? 0)} – ${formatCurrency(maxMonthlyPayment ?? 0)}`;

  const paymentSub = isFrench
    ? 'Cuota fija mensual'
    : 'Rango: última cuota → primera cuota';

  return (
    <section aria-label="Resumen del préstamo">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Resumen del Préstamo</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card
          label="Monto del Préstamo"
          value={formatCurrency(params.amount)}
          subvalue={`${params.termMonths} meses · ${params.annualRate}% anual`}
          accentColor="bg-blue-500"
          iconPath="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
        <Card
          label={isFrench ? 'Cuota Mensual' : 'Rango de Cuotas'}
          value={paymentValue}
          subvalue={paymentSub}
          accentColor="bg-emerald-500"
          iconPath="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
        <Card
          label="Total Intereses"
          value={formatCurrency(totalInterest)}
          subvalue="Costo financiero del préstamo"
          accentColor="bg-amber-500"
          iconPath="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
        />
        <Card
          label="Total Pagado"
          value={formatCurrency(totalPaid)}
          subvalue="Capital + Intereses"
          accentColor="bg-violet-500"
          iconPath="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z"
        />
        <Card
          label="Interés sobre Total"
          value={formatPercentage(interestPercentage)}
          subvalue="Del monto total pagado"
          accentColor="bg-rose-500"
          iconPath="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
        />
      </div>
    </section>
  );
}
