# Calculadora de Amortización

Aplicación web profesional para generar tablas de amortización con los métodos **Francés** (cuota fija) y **Alemán** (capital fijo). Exporta a Excel y CSV. Todo el cálculo se realiza localmente en el navegador, sin base de datos ni APIs externas.

## Características

- Método Francés: cuota constante, capital creciente, interés decreciente
- Método Alemán: capital constante, cuota e interés decrecientes
- Paginación automática para plazos mayores a 36 meses
- Resumen anual colapsable
- Exportación a Excel (.xlsx) con 3 hojas: tabla, resumen anual y parámetros
- Exportación a CSV
- Validaciones en tiempo real
- 100% client-side, sin base de datos
- Responsive (mobile-first)

## Stack Técnico

- **Framework:** Next.js 14 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Exportación:** SheetJS (xlsx)

## Instalación Local

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd app-amortizacion

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## Scripts Disponibles

```bash
npm run dev    # Servidor de desarrollo (http://localhost:3000)
npm run build  # Build de producción
npm run start  # Servidor de producción
npm run lint   # Linting con ESLint
```

## Deploy en Vercel

1. Hacer push del repositorio a GitHub
2. Ir a [vercel.com](https://vercel.com) y crear una cuenta o iniciar sesión
3. Hacer clic en **"Add New Project"** y conectar el repositorio de GitHub
4. Vercel detectará automáticamente la configuración de Next.js
5. Hacer clic en **"Deploy"**

No se requieren variables de entorno. El deploy tarda aproximadamente 1-2 minutos.

## Métodos de Amortización

### Francés (Cuota Fija)

La cuota mensual es **constante** durante todo el plazo. Al inicio se paga más interés y menos capital; al final, más capital y menos interés.

**Fórmula:**
```
Cuota = Monto × (r × (1 + r)^n) / ((1 + r)^n - 1)
donde r = tasa_anual / 12 / 100
```

### Alemán (Capital Fijo)

El capital amortizado cada mes es **constante**. La cuota decrece con el tiempo porque los intereses disminuyen conforme baja el saldo pendiente.

**Fórmula:**
```
Capital_mensual = Monto / n
Cuota_i = Capital_mensual + (Saldo_anterior × r)
```

## Estructura del Proyecto

```
/app
  layout.tsx          Layout global con metadata
  page.tsx            Página principal con gestión de estado
  globals.css         Estilos globales con Tailwind
/components
  AmortizationForm.tsx    Formulario de inputs con validaciones
  AmortizationTable.tsx   Tabla con paginación y sticky header
  SummaryCards.tsx        Cards de resumen del préstamo
  YearlySummary.tsx       Resumen anual colapsable
  ExportButtons.tsx       Botones de exportación Excel/CSV
/lib
  amortization.ts     Lógica de cálculo (francés y alemán)
  exportUtils.ts      Exportación a Excel y CSV
  formatters.ts       Utilidades de formato numérico y moneda
/types
  index.ts            Tipos TypeScript compartidos
```
