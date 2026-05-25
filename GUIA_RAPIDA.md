# Quick Start & Ejemplos - QR Code Generator

Guía rápida para empezar a usar la aplicación y ejemplos prácticos de casos de uso.

## ⚡ Inicio en 30 Segundos

```bash
# 1. Clonar
git clone https://github.com/PauloPabDev/qrCodes.git
cd qr-generator-app

# 2. Instalar (2 min)
npm install

# 3. Ejecutar (10 seg)
npm run dev

# 4. Abrir en navegador
# http://localhost:3000
```

✅ **Listo**. Ya tienes la app corriendo en modo desarrollo.

---

## 📱 Uso Básico

### Generar un QR Simple

1. Abre http://localhost:3000
2. En el campo "Texto o URL", pega: `https://github.com/PauloPabDev`
3. ¡El QR se genera automáticamente!
4. Haz clic en **"Descargar SVG"** o **"Descargar PNG"**

### Personalizar Colores

1. Genera un QR normal
2. Abre el colorpicker en "Color QR" → selecciona tu color favorito
3. Abre el colorpicker en "Fondo" → selecciona fondo
4. El QR se actualiza en tiempo real

### Copiar para Web

1. Genera un QR
2. Haz clic en **"Copiar SVG"**
3. Pega en tu HTML:
   ```html
   <div id="qr-container">
     <!-- Pega aquí el SVG -->
   </div>
   ```

---

## 🎯 Casos de Uso Prácticos

### Caso 1: QR de Contacto (vCard)

Comparte tu información de contacto instantáneamente.

**Entrada**:
```
BEGIN:VCARD
VERSION:3.0
FN:Paulo Páez
TEL:+34 123 456 789
EMAIL:hola@paulo.dev
URL:https://paulo.dev
END:VCARD
```

**Pasos**:
1. Copia el vCard completo
2. Pega en el campo
3. Selecciona "QR normal"
4. Corrección de error: **M** (recomendado)
5. Descargar como PNG para imprimir

---

### Caso 2: WiFi para Clientes

Conecta visitantes a tu red sin compartir contraseña visible.

**Entrada**:
```
WIFI:T:WPA;S:MiRed;P:MiContraseña;;
```

**Pasos**:
1. Reemplaza `MiRed` con tu SSID
2. Reemplaza `MiContraseña` con tu contraseña
3. Pega en el generador
4. Escala: **6×** (visible desde 2-3 metros)
5. Descarga como PNG, imprime y pega en recepción

**Resultado**: Los clientes escanean y se conectan automáticamente.

---

### Caso 3: Mercado de Campañas Publicitarias

Código QR personalizado que coincida con tu branding.

**Entrada**: `https://mitienda.com/promocion/2026`

**Configuración**:
- Escala: **8×**
- Color QR: Color principal de tu marca (ej: `#0066FF`)
- Fondo: Blanco o color complementario
- Padding: **20px** (espacio alrededor)
- Borde: **2px** con tu color secundario

**Resultado**: QR profesional que se integra con tus materiales de marketing.

---

### Caso 4: QR para Eventos (Check-in)

Crea QR único para cada attendee.

**Entrada**: `https://evento.app/checkin?ticket=EVENTO2026_001`

**Pasos**:
1. Genera uno para cada attendee (cambia el ticket ID)
2. Descarga como PNG
3. Imprime en tarjetas de acceso
4. Escanea en la entrada para registrar asistencia

---

### Caso 5: Micro QR para Espacios Pequeños

Ideal para etiquetas, pegatinas o QR muy pequeños.

**Entrada**: `pablo.dev` (corto)

**Configuración**:
- Tipo: **Micro QR**
- Escala: **2-3×**
- Padding: **8px**
- Resultado: QR muy compacto

**Uso**: Imprime en etiquetas 2x2 cm para productos.

---

## 🎨 Paletas de Color Recomendadas

### Profesional
```
Color QR: #000000 (Negro)
Fondo: #FFFFFF (Blanco)
Borde: #333333 (Gris oscuro)
```

### Vibrante
```
Color QR: #FF6B6B (Rojo)
Fondo: #F7F7F7 (Gris claro)
Borde: #FF6B6B
```

### Tech
```
Color QR: #0066FF (Azul)
Fondo: #FFFFFF (Blanco)
Borde: #0066FF
```

### Naturaleza
```
Color QR: #2D5016 (Verde oscuro)
Fondo: #F0F4E6 (Verde claro)
Borde: #2D5016
```

### Paulo Dev (Branding Original)
```
Color QR: #0F0F0F (Negro)
Fondo: #FAFAF8 (Crema)
Borde: #F2B705 (Oro)
```

---

## 📊 Comparativa: QR Code vs Micro QR

### QR Code (Normal)
- Soporta: URLs largas, vCards, WiFi, texto libre
- Capacidad: Hasta 2953 bytes
- Tamaños: Flexible (pequeño a grande)
- Error Correction: L, M, Q, **H** (máximo)
- **Cuándo usar**: Casi siempre (es el estándar)

### Micro QR
- Soporta: Texto corto, números, URLs muy cortas
- Capacidad: 21 caracteres alfanuméricos máximo
- Tamaños: Muy pequeño, muy compacto
- Error Correction: L, M, Q (NO H)
- **Cuándo usar**: Etiquetas, espacios limitados

---

## ⚙️ Configuración Recomendada por Escenario

### 📲 QR en Pantalla Digital (Mobile)
```
Escala: 4-5×
Padding: 12px
Borde: No necesario
Corrección error: M (15%)
```

### 🖨️ QR Impreso (Papel A4)
```
Escala: 6-8×
Padding: 15px
Borde: 2px para delimitar
Corrección error: Q (25%) o H (30%)
```

### 🏢 QR Gigante (Mural/Billboard)
```
Escala: 10× (máximo)
Padding: 20px
Borde: 3px
Corrección error: Q (25%)
Distancia de escaneo: 5+ metros
```

### 📦 QR Pequeño (Producto/Etiqueta)
```
Tipo: Micro QR
Escala: 2-3×
Padding: 8px
Corrección error: M (15%)
Tamaño final: 1-2 cm
```

### 🎟️ QR en Entrada (Evento)
```
Escala: 5-6×
Padding: 12px
Borde: 1px
Corrección error: H (30%) - importante si se daña
Contenido: URL con token único
```

---

## 🔧 Troubleshooting

### "El contenido es demasiado largo para Micro QR"
**Solución**: Cambia a "QR normal" en el selector de tipo.

### El QR no se escanea bien
**Soluciones**:
- Aumenta la escala (1-2× más grande)
- Incrementa corrección de error (M → Q → H)
- Asegúrate que hay contraste entre QR y fondo
- Aleja la cámara del teléfono 10-20 cm

### El PNG sale borroso/pixelado
**Solución**: 
- Descarga a escala mayor (8-10×)
- La app genera 2x resolución automáticamente
- Si aún es pequeño, aumenta escala antes de descargar

### No se copia el SVG
**Solución**:
- Intenta de nuevo (la interfaz es rápida)
- Asegúrate que el QR se generó (debe aparecer en preview)
- Si persiste, descarga SVG en lugar de copiar

---

## 📝 Consejos Pro

### 1. Siempre Test Antes de Imprimir
- Genera el QR
- Escanea con tu teléfono ANTES de imprimir
- Verifica que apunta a la URL correcta

### 2. Reserva Espacio Alrededor
- Siempre usa padding (mínimo 8px, mejor 12px)
- El espacio blanco alrededor es crítico
- No pegues el QR pegado a otros elementos

### 3. Contraste es Rey
- Negro sobre blanco: ✅ Óptimo
- Azul sobre blanco: ✅ Bueno
- Rojo sobre rojo: ❌ No funciona
- Usa `corrección error Q o H` si usas colores

### 4. Escala según Distancia
- 0.5m de distancia: escala 2-3×
- 1m de distancia: escala 4-5×
- 2m de distancia: escala 6-8×
- 5m+ de distancia: escala 10×

### 5. URLs Cortas = QR Más Simple
- "https://google.com" → pequeño QR
- "https://google.com?param1=value1&param2=value2" → QR más grande
- Usa acortadores (bit.ly, tinyurl) para URLs largas

---

## 🚀 Integración con Otros Sistemas

### Markdown
```markdown
![QR Code](./qr.svg)
```

### HTML
```html
<img src="./qr.svg" alt="Escanea para más info" width="200">
```

### React
```jsx
import QRImage from './qr.svg';

export default function Component() {
  return <img src={QRImage} alt="QR Code" />;
}
```

### Email (PNG recomendado)
```html
<img src="cid:qr-code" alt="Escanea para acceder" width="300">
```

---

## 📚 Recursos Útiles

- **Generador en línea**: Esta aplicación 🎉
- **Decodificador QR**: https://zxing.org/w/decode.jspx
- **Validador de vCard**: https://www.validvcard.com/
- **WiFi QR Generator Estándar**: https://www.qr-code-generator.com/wifi-qr-code/

---

## ✨ Tips de Diseño

### Logos en QR
⚠️ **No recomendado para principiantes**
- Máximo 20% del QR cubierto
- Fondo blanco sólido en el logo
- Requiere corrección error **H**

### Patrones de Fondo
❌ **Evita**:
- Fondos muy elaborados
- Colores muy similares
- Gradientes

✅ **Usa**:
- Colores sólidos
- Contraste alto
- Fondos simples

### Donde Colocar QR
✅ **Buenas ubicaciones**:
- Centro del material
- Esquina inferior derecha
- Junto a explicación de qué hace

❌ **Evitar**:
- Muy pequeño (< 1cm)
- En bordes (se corta)
- Sobre texto importante

---

**¡Ahora estás listo para generar códigos QR profesionales!** 🎉

Para más info, consulta el [README.md](./README.md) o [GUIA_TECNICA.md](./GUIA_TECNICA.md).

Última actualización: 2026-05-25
