# Guía Técnica - QR Code Generator

Documentación técnica detallada para desarrolladores que deseen entender, modificar o extender el proyecto.

## 📋 Tabla de Contenidos

1. [Arquitectura General](#arquitectura-general)
2. [Estructura de Carpetas](#estructura-de-carpetas)
3. [Componentes](#componentes)
4. [API Routes](#api-routes)
5. [Tipos TypeScript](#tipos-typescript)
6. [Flujo de Generación de QR](#flujo-de-generación-de-qr)
7. [Estilos y Diseño](#estilos-y-diseño)
8. [Performance](#performance)
9. [Testing](#testing)
10. [Deployment](#deployment)

---

## Arquitectura General

### Stack de Tecnologías

```
Frontend
  ↓
Next.js 16 (App Router)
  ├── React 19.2 (UI Components)
  ├── TypeScript (Type Safety)
  └── Tailwind CSS 4 (Styling)

Backend
  ↓
Next.js API Routes (Edge Computing)
  └── bwip-js 4.10 (QR Generation)

Iconos
  └── Lucide React 1.16
```

### Patrones Arquitectónicos

- **Client-Server**: UI en cliente, generación de QR en servidor
- **Component-Based**: Componentes React reutilizables
- **State Management**: React Hooks (useState, useCallback, useEffect)
- **API Communication**: Fetch API con JSON

---

## Estructura de Carpetas

```
qr-generator-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx                    # Layout raíz
│   │   ├── page.tsx                      # Página principal
│   │   ├── globals.css                   # Estilos globales (si existe)
│   │   └── api/
│   │       └── generate/
│   │           └── route.ts              # POST /api/generate
│   │
│   ├── components/
│   │   ├── QRForm.tsx                    # Componente principal (client)
│   │   └── ...                           # Otros componentes
│   │
│   ├── types/
│   │   └── qr.ts                         # Tipos compartidos
│   │
│   ├── lib/
│   │   └── (funciones utilitarias)       # Si es necesario
│   │
│   └── hooks/
│       └── (custom hooks)                # Si es necesario
│
├── public/
│   ├── favicon.ico
│   └── ...                               # Assets estáticos
│
├── .next/
│   └── (Build output - ignorar)          # Generado automáticamente
│
├── node_modules/
│   └── (Dependencies - ignorar)          # Generado por npm
│
├── package.json                          # Dependencias del proyecto
├── next.config.ts                        # Configuración de Next.js
├── tailwind.config.ts                    # Configuración de Tailwind
├── tsconfig.json                         # Configuración de TypeScript
└── README.md                             # Documentación
```

---

## Componentes

### QRForm.tsx (Principal)

El componente principal que maneja toda la lógica de la aplicación.

#### Estado Manejado
```typescript
- text: string                    // Contenido del QR
- kind: QRKind                   // "qrcode" | "microqrcode"
- errorCorrection: ErrorCorrectionLevel  // "L" | "M" | "Q" | "H"
- scale: number                  // 1-10
- foreground: string             // Color del QR (#000000)
- background: string             // Color de fondo (#ffffff)
- padding: number                // Espacio alrededor (0-30)
- borderWidth: number            // Ancho del borde (0-10)
- borderColor: string            // Color del borde
- svg: string                    // SVG generado
- error: string                  // Mensaje de error
- loading: boolean               // Estado de carga
- copied: boolean                // Estado del botón Copiar
```

#### Funciones Principales

**`generateQR()`**
- Valida que `text` no esté vacío
- Hace POST a `/api/generate` con los parámetros
- Actualiza estado `svg` con el resultado
- Maneja errores y actualiza estado `error`

**`downloadSVG()`**
- Crea Blob del SVG
- Descarga como archivo `{kind}.svg`

**`downloadPNG()`**
- Convierte SVG a Image
- Renderiza en Canvas con escala 2x
- Descarga como PNG `{kind}.png`

**`copySVG()`**
- Copia SVG a portapapeles
- Muestra feedback visual por 2 segundos

**`clear()`**
- Limpia todo el estado
- Reinicia la aplicación

#### Debounce
Usa `useEffect` con `setTimeout` (300ms) para evitar llamadas excesivas a la API:
```typescript
const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
// Se limpia y recrea en cada cambio de dependencias
```

---

## API Routes

### POST /api/generate

**Entrada** (JSON):
```typescript
{
  text: string                    // Requerido
  kind?: "qrcode" | "microqrcode" // Default: "qrcode"
  errorCorrection?: "L"|"M"|"Q"|"H" // Default: "M"
  scale?: number                  // Default: 4, Min: 1, Max: 10
  foreground?: string             // Default: "000000"
  background?: string             // Default: "ffffff"
  padding?: number                // Default: 12 (micro) o 8
  borderWidth?: number            // Default: 0, Min: 0, Max: 10
  borderColor?: string            // Default: "000000"
}
```

**Salida** (Éxito - 200):
```typescript
{
  svg: string  // SVG markup completo con width/height
}
```

**Salida** (Error - 400/500):
```typescript
{
  error: string  // Mensaje de error en español
}
```

**Validaciones**
1. `text` no puede estar vacío
2. `kind` debe ser válido
3. Micro QR no soporta error correction "H"
4. Parámetros numéricos se limitan a rangos válidos
5. Colores se normalizan (se quita # y se toma primeros 6 caracteres)

**Manejo de Errores Específicos**
- "too long" / "data too" / "capacity" → "El contenido es demasiado largo para Micro QR"
- Otros errores → mensaje del servidor

---

## Tipos TypeScript

### types/qr.ts

```typescript
export type QRKind = "qrcode" | "microqrcode";

export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";

export interface QRFormState {
  text: string;
  kind: QRKind;
  errorCorrection: ErrorCorrectionLevel;
  scale: number;
  foreground: string;
  background: string;
  padding: number;
  borderWidth: number;
  borderColor: string;
}
```

---

## Flujo de Generación de QR

### Flujo Completo

```
1. USUARIO ESCRIBE EN TEXTAREA
   ↓
2. onChange → setText(valor)
   ↓
3. useEffect detecta cambio en dependencias
   ↓
4. Limpia debounce anterior
   ↓
5. Crea nuevo setTimeout (300ms)
   ↓
6. [ESPERA 300ms - SI NO HAY MÁS CAMBIOS]
   ↓
7. Llamada a generateQR()
   ↓
8. Validación: text no está vacío
   ↓
9. setLoading(true)
   ↓
10. fetch("/api/generate", { method: "POST", body: JSON.stringify({...}) })
    ↓
11. [SERVIDOR: bwip-js.toSVG() genera SVG]
    ↓
12. Respuesta JSON { svg: "..." }
    ↓
13. setSvg(data.svg)
    ↓
14. setLoading(false)
    ↓
15. UI ACTUALIZA CON VISTA PREVIA
```

### Servidor: Generación de SVG

```javascript
// 1. bwip-js genera SVG
const rawSvg = bwipjs.toSVG({
  bcid: kind,                 // "qrcode" o "microqrcode"
  text: text.trim(),
  scale: number,
  barcolor: foreground,       // Color del QR
  backgroundcolor: background,
  eclevel: errorCorrection,   // Nivel de corrección
  padding*: pad               // Relleno
});

// 2. bwip-js solo genera viewBox, no width/height
// Inyectamos width/height para render correcto en browsers
const vb = rawSvg.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/)
if (vb) {
  svg = rawSvg.replace("<svg ", `<svg width="${vb[1]}" height="${vb[2]}" `)
}

// 3. Si hay borde, lo añadimos
if (bw > 0) {
  const rect = `<rect x="..." y="..." ... stroke="#${bc}" .../>`
  svg = svg.replace("</svg>", `${rect}</svg>`)
}

// 4. Retornamos JSON
return { svg }
```

---

## Estilos y Diseño

### Sistema de Colores (Paulo Dev)

```css
--color-primary-gold: #F2B705;    /* Acciones principales */
--color-accent-emerald: #17A078;  /* Elementos secundarios */
--color-dark: #0F0F0F;            /* Texto principal */
--color-bg-light: #FAFAF8;        /* Fondo principal */
--color-bg-preview: #F5F3EE;      /* Fondo preview */
--color-border: #dedad2;          /* Bordes */
--color-error: #dc2626;           /* Errores */
--color-warning: #fef9e0;         /* Advertencias */
```

### Tipografía

```css
--font-display: "Serif moderna"    /* Headings */
--font-body: "Sans-serif legible"  /* Body text */
--font-mono: "Monoespaciada"       /* Código/etiquetas */
```

### Componentes Reutilizables

**Input Textarea**
```tsx
- Border: #dedad2 (1.5px)
- Focus: #F2B705 border + shadow
- Rounded: 10px
```

**Botones**
- **Primary**: Fondo #F2B705, texto #0F0F0F
- **Secondary**: Border #F2B705, texto #F2B705
- **Ghost**: Border #dedad2, texto #1a1a1a
- **Danger**: Border y texto #dc2626 (hover)

### Tailwind Config

Se usa Tailwind CSS 4 con PostCSS 4:
```typescript
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Extender temas si es necesario
    }
  }
}
```

---

## Performance

### Optimizaciones Implementadas

1. **Debounce en Búsqueda** (300ms)
   - Evita llamadas a API en cada keystroke
   - Mejora experiencia de usuario

2. **Memoización**
   - `useCallback` para `generateQR()`
   - Previene re-renders innecesarios

3. **SVG como Primario**
   - Más comprimido que PNG
   - Descarga más rápida
   - Escalable sin pérdida

4. **Canvas 2x para PNG**
   - Genera PNG de alta resolución
   - Mejor para impresión

5. **Cleanup de Recursos**
   - `URL.revokeObjectURL()` para liberar memoria
   - Limpieza de timeouts en useEffect

### Métricas Esperadas

- **First Paint**: < 100ms
- **Time to Interactive**: < 500ms
- **SVG Generation**: 50-200ms (depende de complejidad)
- **PNG Conversion**: 100-300ms

---

## Testing

### Tests Unitarios (Recomendado)

```typescript
// generate/route.test.ts
describe('POST /api/generate', () => {
  it('should generate valid QR SVG', async () => {
    const res = await fetch('/api/generate', {
      method: 'POST',
      body: JSON.stringify({ text: 'test' })
    })
    expect(res.status).toBe(200)
    expect(res.svg).toContain('<svg')
  })
  
  it('should reject empty text', async () => {
    const res = await fetch('/api/generate', {
      method: 'POST',
      body: JSON.stringify({ text: '' })
    })
    expect(res.status).toBe(400)
  })
})
```

### Tests de Componentes (Recomendado)

```typescript
// QRForm.test.tsx
describe('QRForm', () => {
  it('should render form inputs', () => {
    render(<QRForm />)
    expect(screen.getByPlaceholderText(/Texto o URL/)).toBeInTheDocument()
  })
  
  it('should generate QR on text change', async () => {
    render(<QRForm />)
    const input = screen.getByPlaceholderText(/Texto o URL/)
    fireEvent.change(input, { target: { value: 'test' } })
    await waitFor(() => {
      expect(screen.getByRole('img')).toBeInTheDocument()
    })
  })
})
```

### E2E Tests (Recomendado)

Usar Playwright o Cypress:
```typescript
test('full user flow', async ({ page }) => {
  await page.goto('http://localhost:3000')
  await page.fill('[placeholder*="Texto o URL"]', 'https://example.com')
  await page.waitForSelector('svg')
  await page.click('button:has-text("Descargar SVG")')
})
```

---

## Deployment

### Vercel (Recomendado)

```bash
# 1. Push a GitHub
git push origin main

# 2. Conectar en Vercel
# https://vercel.com/new

# 3. Seleccionar repositorio
# 4. Vercel auto-detecta Next.js
# 5. Deploy automático en merge a main
```

### Variables de Entorno

No se requieren para esta aplicación (está hardcoded).

Si necesitas añadir:
```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Build Optimization

```bash
# next.config.ts
export default {
  compress: true,
  reactStrictMode: true,
  swcMinify: true,
  productionBrowserSourceMaps: false
}
```

### Serverless Functions

API routes se deplayan como Serverless Functions:
- **Cold Start**: ~500ms inicial
- **Warm Start**: ~50ms (con caché)
- **Timeout**: 60 segundos

---

## Modificaciones Comunes

### Agregar Nueva Opción de Personalización

1. Añadir estado en `QRForm.tsx`:
   ```typescript
   const [newOption, setNewOption] = useState(defaultValue);
   ```

2. Añadir control en UI

3. Pasar en fetch a `/api/generate`:
   ```typescript
   body: JSON.stringify({ ..., newOption })
   ```

4. Recibir en `route.ts`:
   ```typescript
   const { newOption = defaultValue } = body;
   ```

5. Pasar a `bwipjs.toSVG()` si aplica

### Soportar Nuevo Tipo de Código

1. Añadir a `ErrorCorrectionLevel` en `types/qr.ts`

2. Añadir opción en select de tipo

3. Validar en `/api/generate`

4. bwip-js soporta muchos formatos: `ean13`, `code128`, etc.

### Cambiar Colores del Tema

1. Modificar `palette` en `page.tsx` y `QRForm.tsx`
2. Actualizar Tailwind config si usas clases
3. Actualizar variables CSS

---

## Recursos

- [Next.js 16 Docs](https://nextjs.org/docs)
- [React 19 Docs](https://react.dev)
- [bwip-js Documentation](https://github.com/metafloor/bwip-js)
- [Tailwind CSS 4](https://tailwindcss.com)

---

**Última actualización**: 2026-05-25
**Mantenedor**: Paulo Páez (@PauloPabDev)
