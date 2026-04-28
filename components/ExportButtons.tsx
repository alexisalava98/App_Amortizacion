'use client';

import { useState } from 'react';
import type { AmortizationResult } from '@/types';
import { exportToExcel, exportToCSV } from '@/lib/exportUtils';

interface Props {
  result: AmortizationResult;
}

export default function ExportButtons({ result }: Props) {
  const [isExportingExcel, setIsExportingExcel] = useState(false);

  async function handleExcelExport() {
    setIsExportingExcel(true);
    try {
      await exportToExcel(result);
    } finally {
      setIsExportingExcel(false);
    }
  }

  function handleCSVExport() {
    exportToCSV(result);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-medium text-gray-500 mr-1">Exportar:</span>

      <button
        type="button"
        onClick={handleExcelExport}
        disabled={isExportingExcel}
        className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 disabled:bg-emerald-400 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-lg text-sm shadow-sm hover:shadow transition-all"
        aria-label="Exportar tabla de amortización a Excel"
      >
        {isExportingExcel ? (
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
            Generando Excel...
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
                d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Exportar a Excel
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleCSVExport}
        className="flex items-center gap-2 bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-700 font-medium py-2 px-4 rounded-lg border border-gray-300 text-sm shadow-sm hover:shadow transition-all"
        aria-label="Exportar tabla de amortización a CSV"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 flex-shrink-0 text-gray-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"
          />
        </svg>
        Exportar a CSV
      </button>

      <span className="text-xs text-gray-400 ml-1 hidden sm:inline">
        Excel: 3 hojas (tabla · resumen anual · parámetros)
      </span>
    </div>
  );
}
