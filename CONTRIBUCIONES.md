# Contribuciones - QR Code Generator

Gracias por tu interés en contribuir a QR Code Generator. Este documento explica cómo hacerlo.

## 🤝 Maneras de Contribuir

### 1. Reportar Bugs
Si encuentras un problema:

1. Verifica que no se haya reportado antes: [Issues](https://github.com/PauloPabDev/qrCodes/issues)
2. Abre un nuevo issue con:
   - Descripción clara del bug
   - Pasos para reproducir
   - Comportamiento esperado vs actual
   - Tu navegador/sistema operativo

**Ejemplo**:
```
Título: El QR no se descarga en Firefox

El botón "Descargar SVG" no hace nada en Firefox 128.

Pasos:
1. Abre la app en Firefox
2. Escribe cualquier URL
3. Haz clic en "Descargar SVG"

Esperado: Se descarga el archivo
Actual: No sucede nada

Sistema: Ubuntu 24.04, Firefox 128.0
```

### 2. Sugerir Mejoras
¿Tienes una idea? Abre un issue con:
- Descripción clara de la mejora
- Por qué la necesitas
- Ejemplos o mockups (si es UI)

**Ejemplo**:
```
Título: Añadir opción de formato QR en diferentes formas

Sería útil poder generar QR con formas diferentes (redondas, cuadradas redondeadas, etc.)
para matching con branding de empresas.

Casos de uso:
- Logos circulares requieren QR circular
- Diseños modernos usan esquinas más redondeadas
```

### 3. Hacer Pull Requests (Código)

#### Requisitos
- Fork el repositorio
- Crea una rama con nombre descriptivo: `feature/qr-shapes` o `fix/download-bug`
- Código limpio, bien indentado
- Mensajes de commit claros
- Tests (si aplica)

#### Pasos

1. **Fork y clonar**
   ```bash
   git clone https://github.com/TU_USUARIO/qrCodes.git
   cd qrCodes/qr-generator-app
   git remote add upstream https://github.com/PauloPabDev/qrCodes.git
   ```

2. **Crear rama**
   ```bash
   git checkout -b feature/tu-caracteristica
   ```

3. **Hacer cambios**
   ```bash
   npm run dev  # Prueba local
   npm run lint # Verifica código
   ```

4. **Commit**
   ```bash
   git add .
   git commit -m "feat: agregar soporte para QR circular"
   ```

5. **Push**
   ```bash
   git push origin feature/tu-caracteristica
   ```

6. **Pull Request**
   - Ve a tu fork en GitHub
   - Haz clic en "Create Pull Request"
   - Describe los cambios claramente
   - Referencia issues relacionados: `Fixes #123`

---

## 📋 Guía de Estilo

### TypeScript/JavaScript

```typescript
// ✅ BIEN
const generateQR = useCallback(async () => {
  if (!text.trim()) return;
  
  setLoading(true);
  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    // ...
  } finally {
    setLoading(false);
  }
}, [text]);

// ❌ EVITAR
const generateQR = () => {
  // Código sin try/catch
  // Variables sin type
  // Nombres ambiguos
}
```

### Nombres de Variables

```typescript
// ✅ BIEN
const errorCorrectionLevel = "M";
const isMicroQRCode = true;
const qrSvgContent = "<svg>...</svg>";

// ❌ EVITAR
const ec = "M";
const isMicro = true;
const svg_data = "<svg>...</svg>";
const data = "...";
```

### Componentes React

```typescript
// ✅ BIEN
interface QRPreviewProps {
  svg: string;
  isLoading: boolean;
  onDownload: () => void;
}

export function QRPreview({ svg, isLoading, onDownload }: QRPreviewProps) {
  return (
    <div className="preview">
      {isLoading && <Spinner />}
      {svg && <SVGRenderer content={svg} />}
    </div>
  );
}

// ❌ EVITAR
export function QRPreview(props: any) {
  return <div>{props.svg}</div>;
}
```

### Comentarios

```typescript
// ✅ BIEN - Solo cuando el "por qué" no es obvio
// Debounce 300ms para evitar llamadas excesivas a la API
// mientras el usuario sigue escribiendo

// ❌ EVITAR
// Incrementa x en 1
x = x + 1;
```

---

## 🧪 Testing

### Correr Tests
```bash
npm run test        # Correr todos los tests
npm run test:watch  # Modo watch
npm run test:coverage # Ver cobertura
```

### Escribir Tests

**Test de Componente**
```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import QRForm from '@/components/QRForm';

describe('QRForm', () => {
  it('should render text input', () => {
    render(<QRForm />);
    expect(screen.getByPlaceholderText(/Texto o URL/)).toBeInTheDocument();
  });

  it('should generate QR on input change', async () => {
    render(<QRForm />);
    const input = screen.getByPlaceholderText(/Texto o URL/);
    
    fireEvent.change(input, { target: { value: 'test' } });
    
    await waitFor(() => {
      expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });
  });
});
```

**Test de API**
```typescript
import { POST } from '@/app/api/generate/route';
import { NextRequest } from 'next/server';

describe('POST /api/generate', () => {
  it('should return valid SVG', async () => {
    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      body: JSON.stringify({ text: 'test' })
    });

    const response = await POST(request);
    const data = await response.json();
    
    expect(response.status).toBe(200);
    expect(data.svg).toContain('<svg');
  });

  it('should reject empty text', async () => {
    const request = new NextRequest('http://localhost:3000/api/generate', {
      method: 'POST',
      body: JSON.stringify({ text: '' })
    });

    const response = await POST(request);
    expect(response.status).toBe(400);
  });
});
```

---

## 🔄 Proceso de Review

Cuando hagas un PR:

1. **Automated Checks** (automático)
   - ESLint pasa ✅
   - TypeScript compila ✅
   - Tests pasan ✅

2. **Code Review** (Paulo)
   - Revisa cambios
   - Sugiere mejoras si es necesario
   - Aprueba o solicita cambios

3. **Merge**
   - Se mergea a `main`
   - Se despliega automáticamente a producción

---

## 📝 Tipos de Cambios

### Feature (Nueva Característica)
```bash
git commit -m "feat: agregar exportación a PDF"
```

### Fix (Corrección de Bug)
```bash
git commit -m "fix: resolver descarga de PNG en Safari"
```

### Refactor (Mejora de Código)
```bash
git commit -m "refactor: simplificar lógica de debounce"
```

### Docs (Documentación)
```bash
git commit -m "docs: actualizar guía de instalación"
```

### Tests (Tests)
```bash
git commit -m "test: agregar tests para API generate"
```

---

## ✅ Checklist Antes de Hacer PR

- [ ] Mi código sigue el estilo del proyecto
- [ ] He corrido `npm run lint` y no hay errores
- [ ] He corrido `npm run test` (si hay tests)
- [ ] He testeado la app localmente (`npm run dev`)
- [ ] Mis cambios no rompen funcionalidad existente
- [ ] He actualizado la documentación si es necesario
- [ ] Mi commit message es claro y descriptivo
- [ ] He vinculado issues relacionados

---

## 🚀 Ideas para Contribuir

### Fácil (Buen primer PR)
- [ ] Mejorar documentación
- [ ] Arreglar typos
- [ ] Mejorar mensajes de error
- [ ] Agregar más idiomas/traducciones

### Intermedio
- [ ] Agregar más niveles de corrección de error
- [ ] Soportar más formatos (vCard v4, etc.)
- [ ] Mejorar UI/UX
- [ ] Agregar tests unitarios

### Avanzado
- [ ] Sistema de temas (dark mode, colores personalizados)
- [ ] Historial de QRs generados
- [ ] Compartir QR en redes sociales
- [ ] Integración con bases de datos
- [ ] API pública para generar QRs

---

## 🤖 Stack para Contribuir

**Necesario conocer**:
- JavaScript/TypeScript
- React 19
- Next.js 16 (App Router)

**Útil pero no necesario**:
- Tailwind CSS
- bwip-js (generación de QR)
- Testing (Vitest, Jest, Playwright)

---

## 📚 Recursos

- [Documentación del Proyecto](./README.md)
- [Guía Técnica](./GUIA_TECNICA.md)
- [Guía Rápida](./GUIA_RAPIDA.md)
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [bwip-js Docs](https://github.com/metafloor/bwip-js)

---

## ❓ Preguntas?

- Abre un [Discussion](https://github.com/PauloPabDev/qrCodes/discussions)
- Contacta a Paulo: https://paulo.dev
- Revisa [Issues anteriores](https://github.com/PauloPabDev/qrCodes/issues)

---

## 📄 Licencia

Al contribuir, aceptas que tu código se publique bajo la misma licencia MIT del proyecto.

---

**¡Gracias por contribuir! 🎉**

Tu ayuda hace que este proyecto sea mejor para todos.

Última actualización: 2026-05-25
