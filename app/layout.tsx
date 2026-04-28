import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Calculadora de Amortización',
  description:
    'Genera tablas de amortización con métodos Francés y Alemán. Exporta a Excel y CSV. Cálculo 100% local en tu navegador.',
  keywords: ['amortización', 'préstamo', 'calculadora', 'tabla', 'francés', 'alemán', 'cuotas'],
  openGraph: {
    title: 'Calculadora de Amortización',
    description: 'Genera tablas de amortización con métodos Francés y Alemán',
    type: 'website',
    locale: 'es_ES',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
