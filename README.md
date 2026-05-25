# QR Code Generator

Una aplicación web moderna para generar códigos QR personalizados con control total sobre estilos, formatos y descargas.

## 🎯 Características

- **Generación en tiempo real**: Visualiza cambios instantáneamente mientras escribes
- **Dos tipos de códigos**:
  - **QR Code**: Para contenido largo (soporta hasta 2953 bytes en modo Kanji)
  - **Micro QR**: Para textos cortos (máx. 21 caracteres alfanuméricos)
- **Niveles de corrección de errores**:
  - **L** (Bajo): 7% de recuperación
  - **M** (Medio): 15% de recuperación
  - **Q** (Alto): 25% de recuperación
  - **H** (Máximo): 30% de recuperación (solo QR Code)
- **Personalización visual**:
  - Colores customizables (QR y fondo)
  - Escala ajustable (1x a 10x)
  - Padding configurable (0 a 30px)
  - Bordes opcionales con color personalizado
- **Exportación flexible**:
  - Descargar como **SVG** (sin pérdida, escalable)
  - Descargar como **PNG** (2x resolución, para imprimir)
  - Copiar SVG al portapapeles
- **Diseño responsivo**: Funciona perfectamente en desktop, tablet y móvil
- **Interfaz intuitiva**: Diseño limpio con sistema de colores Paulo Dev (oro, esmeralda, negro)

## 🚀 Inicio Rápido

### Requisitos
- Node.js 18+
- npm o yarn

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/PauloPabDev/qrCodes.git
   cd qr-generator-app
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   # o
   yarn install
   ```

3. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   # o
   yarn dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 📖 Cómo Usar

### Paso 1: Ingresa tu contenido
En el campo **"Texto o URL"** escribe:
- URLs completas: `https://tu-sitio.com`
- Números de teléfono: `+34 123 456 789`
- Información de contacto: `vCard` formatos
- Texto libre: cualquier contenido

### Paso 2: Elige el tipo de código
- **QR normal**: Para cualquier cantidad de datos
- **Micro QR**: Para textos muy cortos (más compacto)

### Paso 3: Configura la corrección de errores
Elige cuánto "daño" puede tolerar el QR:
- Usa **L** si el código nunca será parcialmente cubierto
- Usa **M** para situaciones normales (recomendado)
- Usa **Q/H** si el código podría estar parcialmente obstruido o en malas condiciones

### Paso 4: Personaliza el aspecto
- **Escala**: Ajusta el tamaño (mayor = más fácil de escanear desde lejos)
- **Color QR**: Elige el color de las líneas (por defecto negro)
- **Fondo**: Elige el color de fondo (por defecto blanco)
- **Padding**: Espacio blanco alrededor del QR
- **Borde**: Añade un borde opcional con color personalizado

### Paso 5: Descarga o copia
- **Descargar SVG**: Vector escalable, perfecto para editores de diseño
- **Descargar PNG**: Imagen rasterizada, lista para web o impresión
- **Copiar SVG**: Pega directamente en HTML/CSS
- **Limpiar**: Reinicia la aplicación

## 🛠 Características Técnicas

### Generación de QR
- Basado en **bwip-js** (biblioteca JavaScript de códigos de barras)
- Renderizado en servidor para máxima compatibilidad
- SVG como formato primario (escalable y editable)

### Niveles de Corrección de Errores
Los códigos QR pueden recuperarse aunque estén parcialmente dañados:

| Nivel | Recuperación | Uso |
|-------|-------------|-----|
| L | 7% | Códigos en ambiente protegido |
| M | 15% | Uso general (recomendado) |
| Q | 25% | Códigos con riesgo de daño |
| H | 30% | Máxima robustez (QR only) |

### Capacidad de Datos

| Tipo | Texto Alfanumérico | Numérico | Bytes |
|------|------------------|----------|-------|
| Micro QR | 21 caracteres | 35 dígitos | 21 bytes |
| QR Code | Hasta 4296 | Hasta 7089 | Hasta 2953 |

## 📁 Estructura del Proyecto

```
qr-generator-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout global con fuentes
│   │   ├── page.tsx            # Página principal
│   │   └── api/
│   │       └── generate/
│   │           └── route.ts    # API para generar QR
│   ├── components/
│   │   └── QRForm.tsx          # Componente principal de formulario
│   └── types/
│       └── qr.ts              # Tipos TypeScript
├── public/                      # Archivos estáticos
├── package.json                # Dependencias
├── next.config.ts              # Config de Next.js 16
├── tsconfig.json               # Config de TypeScript
└── tailwind.config.ts          # Config de Tailwind CSS
```

## 🎨 Sistema de Diseño

La aplicación usa el sistema de diseño **Paulo Dev**:

- **Primario (Oro)**: `#F2B705` - Acciones principales
- **Acento (Esmeralda)**: `#17A078` - Elementos secundarios
- **Oscuro**: `#0F0F0F` - Texto principal
- **Neutral**: Escala de grises para bordes y fondos

Fuentes:
- Display: Fuente serif moderna
- Body: Fuente sans-serif legible
- Mono: Fuente monoespaciada para etiquetas

## 🔧 Desarrollo

### Scripts disponibles

```bash
npm run dev       # Inicia servidor de desarrollo (hot reload)
npm run build     # Compila para producción
npm start         # Inicia servidor de producción
npm run lint      # Ejecuta ESLint
```

### Stack Tecnológico

| Tecnología | Versión | Propósito |
|------------|---------|----------|
| Next.js | 16.2 | Framework React/SSR |
| React | 19.2 | Librería UI |
| TypeScript | 5 | Tipado estático |
| Tailwind CSS | 4 | Estilos |
| Lucide React | 1.16 | Iconos |
| bwip-js | 4.10 | Generación de códigos |

### Flujo de Datos

```
Usuario escribe → Debounce (300ms) 
  ↓
Fetch a /api/generate
  ↓
bwip-js genera SVG
  ↓
Se inyecta width/height
  ↓
Se renderiza en preview
  ↓
Botones para descargar/copiar
```

## 🐛 Manejo de Errores

La aplicación maneja automáticamente:

- **Contenido vacío**: No genera QR
- **Contenido muy largo**: Sugiere usar QR normal
- **Micro QR inválido**: Restringe opciones según tipo
- **Corrección de error incompatible**: Autoajusta en Micro QR
- **Errores de servidor**: Muestra mensajes claros en español

## 📱 Responsive Design

- **Mobile (< 768px)**: Stack vertical, panel de configuración arriba
- **Tablet (768px - 1024px)**: Dos columnas, layout flexible
- **Desktop (> 1024px)**: Dos columnas lado a lado (ancho máx. 1100px)

## 🌐 Compatibilidad

- ✅ Chrome/Edge (últimas versiones)
- ✅ Firefox (últimas versiones)
- ✅ Safari (últimas versiones)
- ✅ iOS Safari 13+
- ✅ Android Chrome 90+

## 📝 Casos de Uso

1. **URLs acortadas para marketing**: Perfecto para campañas imprimidas
2. **Datos de contacto (vCard)**: Comparte información rápidamente
3. **WiFi**: Conecta visitantes a tu red con un QR
4. **Eventos**: Entradas o check-in digital
5. **Diseño**: QR personalizados para coincidentes con branding
6. **Social media**: Enlaces a redes en materiales impresos

## 🤝 Créditos

Desarrollado por **Paulo Páez** (@PauloPabDev)

- GitHub: https://github.com/PauloPabDev
- Portafolio: https://paulo.dev

### Librerías utilizadas
- [bwip-js](https://github.com/metafloor/bwip-js) - Códigos de barras y QR
- [lucide-react](https://lucide.dev/) - Iconos
- [Tailwind CSS](https://tailwindcss.com/) - Framework de estilos
- [Next.js](https://nextjs.org/) - Framework React

## 📄 Licencia

Este proyecto está disponible bajo licencia MIT.

## 💬 Feedback

¿Encontraste un bug? ¿Tienes una sugerencia?

- Abre un [issue en GitHub](https://github.com/PauloPabDev/qrCodes/issues)
- Contacta a través de [paulo.dev](https://paulo.dev)

---

**Hecho con ❤️ por Paulo Páez**

Última actualización: 2026-05-25
