'use client';

import { useState } from 'react';
import type { YearlySummaryItem } from '@/types';
import { formatCurrency } from '@/lib/formatters';

interface Props {
  yearlySummary: YearlySummaryItem[];
}

export default function YearlySummary({ yearlySummary }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const totalPrincipal = yearlySummary.reduce((s, y) => s + y.totalPrincipal, 0);
  const totalInterest = yearlySummary.reduce((s, y) => s + y.totalInterest, 0);

  return (
    <section
      className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
      aria-label="Resumen anual"
    >
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors text-left"
        aria-expanded={isOpen}
        aria-controls="yearly-summary-table"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-indigo-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-base font-semibold text-gray-800">Resumen Anual</h2>
            <p className="text-xs text-gray-400">
              {yearlySummary.length} año{yearlySummary.length !== 1 ? 's' : ''} · haz clic para{' '}
              {isOpen ? 'ocultar' : 'ver detalle'}
            </p>
          </div>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div id="yearly-summary-table" className="border-t border-gray-200 overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="bg-indigo-50 text-indigo-900">
                <th
                  scope="col"
                  className="py-3 px-4 text-left font-semibold text-xs uppercase tracking-wide"
                >
                  Año
                </th>
                <th
                  scope="col"
                  className="py-3 px-4 text-right font-semibold text-xs uppercase tracking-wide"
                >
                  Capital Pagado
                </th>
                <th
                  scope="col"
                  className="py-3 px-4 text-right font-semibold text-xs uppercase tracking-wide"
                >
                  Intereses Pagados
                </th>
                <th
                  scope="col"
                  className="py-3 px-4 text-right font-semibold text-xs uppercase tracking-wide"
                >
                  Saldo Final
                </th>
              </tr>
            </thead>
            <tbody>
              {yearlySummary.map((item, index) => (
                <tr
                  key={item.year}
                  className={[
                    'border-b border-gray-100 transition-colors hover:bg-indigo-50/50',
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50/60',
                  ].join(' ')}
                >
                  <td className="py-2.5 px-4 font-medium text-gray-700">Año {item.year}</td>
                  <td className="py-2.5 px-4 text-right text-blue-700 tabular-nums">
                    {formatCurrency(item.totalPrincipal)}
                  </td>
                  <td className="py-2.5 px-4 text-right text-amber-700 tabular-nums">
                    {formatCurrency(item.totalInterest)}
                  </td>
                  <td className="py-2.5 px-4 text-right text-gray-700 tabular-nums">
                    {formatCurrency(item.endingBalance)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-gray-100 font-semibold border-t-2 border-gray-300">
                <td className="py-3 px-4 text-gray-700 text-xs uppercase tracking-wide">Total</td>
                <td className="py-3 px-4 text-right text-blue-800 tabular-nums">
                  {formatCurrency(totalPrincipal)}
                </td>
                <td className="py-3 px-4 text-right text-amber-800 tabular-nums">
                  {formatCurrency(totalInterest)}
                </td>
                <td className="py-3 px-4 text-right text-gray-500 text-xs italic">—</td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </section>
  );
}
