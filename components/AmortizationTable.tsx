'use client';

import { useState, useEffect } from 'react';
import type { AmortizationRow } from '@/types';
import { formatCurrency } from '@/lib/formatters';

interface Props {
  rows: AmortizationRow[];
  termMonths: number;
}

const ROWS_PER_PAGE = 12;

export default function AmortizationTable({ rows, termMonths }: Props) {
  const usePagination = termMonths > 36;
  const totalPages = usePagination ? Math.ceil(rows.length / ROWS_PER_PAGE) : 1;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [rows]);

  const displayedRows = usePagination
    ? rows.slice((currentPage - 1) * ROWS_PER_PAGE, currentPage * ROWS_PER_PAGE)
    : rows;

  function goToPage(page: number) {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  }

  const startPeriod = usePagination ? (currentPage - 1) * ROWS_PER_PAGE + 1 : 1;
  const endPeriod = usePagination
    ? Math.min(currentPage * ROWS_PER_PAGE, rows.length)
    : rows.length;

  return (
    <section aria-label="Tabla de amortización">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Tabla de Amortización</h2>
        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          {rows.length} cuota{rows.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <div className="max-h-[520px] overflow-y-auto">
            <table className="w-full min-w-[540px] text-sm border-collapse">
              <thead className="sticky top-0 z-10">
                <tr className="bg-blue-700 text-white">
                  <th
                    scope="col"
                    className="py-3.5 px-4 text-left font-semibold text-xs uppercase tracking-wide"
                  >
                    N° Cuota
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 text-right font-semibold text-xs uppercase tracking-wide"
                  >
                    Cuota Total
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 text-right font-semibold text-xs uppercase tracking-wide"
                  >
                    Capital
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 text-right font-semibold text-xs uppercase tracking-wide"
                  >
                    Interés
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 text-right font-semibold text-xs uppercase tracking-wide"
                  >
                    Saldo Pendiente
                  </th>
                </tr>
              </thead>
              <tbody>
                {displayedRows.map((row, index) => (
                  <tr
                    key={row.period}
                    className={[
                      'border-b border-gray-100 transition-colors hover:bg-blue-50',
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50/60',
                    ].join(' ')}
                  >
                    <td className="py-2.5 px-4 font-medium text-gray-600 tabular-nums">
                      {row.period}
                    </td>
                    <td className="py-2.5 px-4 text-right text-gray-800 font-medium tabular-nums">
                      {formatCurrency(row.payment)}
                    </td>
                    <td className="py-2.5 px-4 text-right text-blue-700 tabular-nums">
                      {formatCurrency(row.principal)}
                    </td>
                    <td className="py-2.5 px-4 text-right text-amber-700 tabular-nums">
                      {formatCurrency(row.interest)}
                    </td>
                    <td className="py-2.5 px-4 text-right text-gray-700 tabular-nums">
                      {formatCurrency(row.balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {usePagination && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-gray-50">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors shadow-sm"
              aria-label="Página anterior"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Anterior
            </button>

            <div className="text-sm text-gray-600 text-center">
              <span className="font-medium">Página {currentPage}</span>
              <span className="text-gray-400"> / {totalPages}</span>
              <span className="block text-xs text-gray-400 mt-0.5">
                Cuotas {startPeriod}–{endPeriod} de {rows.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors shadow-sm"
              aria-label="Página siguiente"
            >
              Siguiente
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="flex gap-4 mt-3 text-xs text-gray-400">
        <span className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 rounded bg-blue-600 opacity-70" />
          Capital
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 rounded bg-amber-500 opacity-70" />
          Interés
        </span>
      </div>
    </section>
  );
}
