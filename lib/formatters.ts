export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercentage(value: number, decimals = 2): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatAmountInput(raw: string): string {
  const cleaned = raw.replace(/[^0-9.]/g, '');
  const dotIndex = cleaned.indexOf('.');
  const normalized =
    dotIndex >= 0
      ? cleaned.slice(0, dotIndex + 1) + cleaned.slice(dotIndex + 1).replace(/\./g, '')
      : cleaned;
  const parts = normalized.split('.');
  const intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.length > 1 ? `${intPart}.${parts[1]}` : intPart;
}

export function parseAmountInput(formatted: string): number {
  return parseFloat(formatted.replace(/,/g, '')) || 0;
}
