import type { AmortizationResult } from '@/types';

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function buildFilename(result: AmortizationResult, ext: string): string {
  const method = result.params.method === 'french' ? 'frances' : 'aleman';
  const amount = Math.round(result.params.amount);
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `amortizacion_${method}_${amount}_${date}.${ext}`;
}

export async function exportToExcel(result: AmortizationResult): Promise<void> {
  const XLSX = await import('xlsx');

  const wb = XLSX.utils.book_new();

  const amortizationData = [
    ['N° Cuota', 'Cuota Total', 'Capital', 'Interés', 'Saldo Pendiente'],
    ...result.rows.map((r) => [r.period, r.payment, r.principal, r.interest, r.balance]),
  ];
  const ws1 = XLSX.utils.aoa_to_sheet(amortizationData);
  XLSX.utils.book_append_sheet(wb, ws1, 'Tabla de Amortización');

  const yearlyData = [
    ['Año', 'Capital Pagado', 'Intereses Pagados', 'Saldo Final'],
    ...result.yearlySummary.map((y) => [y.year, y.totalPrincipal, y.totalInterest, y.endingBalance]),
  ];
  const ws2 = XLSX.utils.aoa_to_sheet(yearlyData);
  XLSX.utils.book_append_sheet(wb, ws2, 'Resumen Anual');

  const methodLabel =
    result.params.method === 'french' ? 'Francés (cuota fija)' : 'Alemán (capital fijo)';
  const paramsData = [
    ['Parámetro', 'Valor'],
    ['Monto del Préstamo', result.params.amount],
    ['Tasa de Interés Anual (%)', result.params.annualRate],
    ['Plazo (meses)', result.params.termMonths],
    ['Método de Amortización', methodLabel],
  ];
  const ws3 = XLSX.utils.aoa_to_sheet(paramsData);
  XLSX.utils.book_append_sheet(wb, ws3, 'Parámetros');

  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([wbout], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });

  triggerDownload(blob, buildFilename(result, 'xlsx'));
}

export function exportToCSV(result: AmortizationResult): void {
  const headers = ['N° Cuota', 'Cuota Total', 'Capital', 'Interés', 'Saldo Pendiente'];
  const dataRows = result.rows.map((r) => [
    r.period,
    r.payment.toFixed(2),
    r.principal.toFixed(2),
    r.interest.toFixed(2),
    r.balance.toFixed(2),
  ]);

  const csvContent = [headers, ...dataRows].map((row) => row.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

  triggerDownload(blob, buildFilename(result, 'csv'));
}
