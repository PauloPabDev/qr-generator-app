"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Download,
  Copy,
  Trash2,
  CheckCheck,
  AlertTriangle,
  QrCode,
  Info,
} from "lucide-react";
import type { ErrorCorrectionLevel, QRKind } from "@/types/qr";

export default function QRForm() {
  const [text, setText] = useState("https://domiburguer.com");
  const [kind, setKind] = useState<QRKind>("qrcode");
  const [errorCorrection, setErrorCorrection] =
    useState<ErrorCorrectionLevel>("M");
  const [scale, setScale] = useState(4);
  const [foreground, setForeground] = useState("#000000");
  const [background, setBackground] = useState("#ffffff");
  const [padding, setPadding] = useState(8);
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const generateQR = useCallback(async () => {
    if (!text.trim()) {
      setSvg("");
      setError("");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          kind,
          errorCorrection,
          scale,
          foreground,
          background,
          padding,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Error generando el QR.");
        setSvg("");
      } else {
        setSvg(data.svg);
      }
    } catch {
      setError("No se pudo conectar con el servidor.");
      setSvg("");
    } finally {
      setLoading(false);
    }
  }, [text, kind, errorCorrection, scale, foreground, background, padding]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      generateQR();
    }, 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [generateQR]);

  function downloadSVG() {
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${kind}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function downloadPNG() {
    const img = new Image();
    const svgBlob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth * 2;
      canvas.height = img.naturalHeight * 2;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(2, 2);
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);

      canvas.toBlob((blob) => {
        if (!blob) return;
        const pngUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = pngUrl;
        a.download = `${kind}.png`;
        a.click();
        URL.revokeObjectURL(pngUrl);
      }, "image/png");
    };
    img.src = url;
  }

  async function copySVG() {
    await navigator.clipboard.writeText(svg);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function clear() {
    setText("");
    setSvg("");
    setError("");
  }

  return (
    <section
      style={{ maxWidth: 1100 }}
      className="mx-auto grid gap-6 p-6 md:grid-cols-[420px_1fr]"
    >
      {/* ── Config panel ── */}
      <div
        className="flex flex-col gap-5 rounded-[16px] border bg-white p-6"
        style={{
          borderColor: "rgba(0,0,0,0.09)",
          boxShadow:
            "0 1px 3px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)",
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-[10px]"
            style={{ background: "#0F0F0F" }}
          >
            <QrCode size={18} color="#F2B705" />
          </div>
          <div>
            <h1
              className="text-xl font-bold leading-tight"
              style={{
                fontFamily: "var(--font-display)",
                color: "#0F0F0F",
              }}
            >
              Generador QR
            </h1>
            <p
              className="text-xs"
              style={{
                fontFamily: "var(--font-mono)",
                color: "#17A078",
                letterSpacing: "1px",
              }}
            >
              qrcode · microqrcode
            </p>
          </div>
        </div>

        <div
          className="h-px"
          style={{ background: "#dedad2" }}
        />

        {/* Text input */}
        <div className="flex flex-col gap-1.5">
          <label
            className="text-xs font-semibold uppercase tracking-widest"
            style={{
              fontFamily: "var(--font-mono)",
              color: "#888880",
            }}
          >
            Texto o URL
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="https://tu-sitio.com, texto, contacto..."
            rows={3}
            className="w-full resize-y rounded-[10px] px-3.5 py-2.5 text-sm outline-none transition-all"
            style={{
              fontFamily: "var(--font-body)",
              border: "1.5px solid #dedad2",
              color: "#1a1a1a",
              background: "#fff",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "#F2B705";
              e.target.style.boxShadow = "0 0 0 3px rgba(242,183,5,0.15)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "#dedad2";
              e.target.style.boxShadow = "none";
            }}
          />
        </div>

        {/* Tipo de código */}
        <div className="flex flex-col gap-1.5">
          <label
            className="text-xs font-semibold uppercase tracking-widest"
            style={{
              fontFamily: "var(--font-mono)",
              color: "#888880",
            }}
          >
            Tipo de código
          </label>
          <select
            value={kind}
            onChange={(e) => {
              const val = e.target.value as QRKind;
              setKind(val);
              if (val === "microqrcode" && errorCorrection === "H") {
                setErrorCorrection("M");
              }
            }}
            className="w-full cursor-pointer rounded-[10px] px-3.5 py-2.5 text-sm outline-none transition-all"
            style={{
              fontFamily: "var(--font-body)",
              border: "1.5px solid #dedad2",
              color: "#1a1a1a",
              background: "#fff",
              appearance: "none",
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23888880' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 14px center",
              paddingRight: 38,
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "#F2B705";
              e.target.style.boxShadow = "0 0 0 3px rgba(242,183,5,0.15)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "#dedad2";
              e.target.style.boxShadow = "none";
            }}
          >
            <option value="qrcode">QR normal</option>
            <option value="microqrcode">Micro QR</option>
          </select>
        </div>

        {/* Corrección de error */}
        <div className="flex flex-col gap-1.5">
          <label
            className="text-xs font-semibold uppercase tracking-widest"
            style={{
              fontFamily: "var(--font-mono)",
              color: "#888880",
            }}
          >
            Corrección de error
          </label>
          <select
            value={errorCorrection}
            onChange={(e) =>
              setErrorCorrection(e.target.value as ErrorCorrectionLevel)
            }
            className="w-full cursor-pointer rounded-[10px] px-3.5 py-2.5 text-sm outline-none transition-all"
            style={{
              fontFamily: "var(--font-body)",
              border: "1.5px solid #dedad2",
              color: "#1a1a1a",
              background: "#fff",
              appearance: "none",
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23888880' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 14px center",
              paddingRight: 38,
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "#F2B705";
              e.target.style.boxShadow = "0 0 0 3px rgba(242,183,5,0.15)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "#dedad2";
              e.target.style.boxShadow = "none";
            }}
          >
            <option value="L">L — Bajo (7%)</option>
            <option value="M">M — Medio (15%)</option>
            <option value="Q">Q — Alto (25%)</option>
            {kind === "qrcode" && (
              <option value="H">H — Máximo (30%)</option>
            )}
          </select>
        </div>

        {/* Escala */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label
              className="text-xs font-semibold uppercase tracking-widest"
              style={{
                fontFamily: "var(--font-mono)",
                color: "#888880",
              }}
            >
              Escala
            </label>
            <span
              className="rounded-[6px] px-2 py-0.5 text-xs font-semibold"
              style={{
                fontFamily: "var(--font-mono)",
                background: "#0F0F0F",
                color: "#F2B705",
              }}
            >
              {scale}×
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            className="w-full cursor-pointer accent-[#F2B705]"
          />
          <div
            className="flex justify-between text-xs"
            style={{ color: "#888880", fontFamily: "var(--font-mono)" }}
          >
            <span>1×</span>
            <span>10×</span>
          </div>
        </div>

        {/* Colores */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label
              className="text-xs font-semibold uppercase tracking-widest"
              style={{
                fontFamily: "var(--font-mono)",
                color: "#888880",
              }}
            >
              Color QR
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={foreground}
                onChange={(e) => setForeground(e.target.value)}
                className="h-10 w-10 cursor-pointer rounded-[10px] border-0 p-0.5"
                style={{ background: "transparent" }}
              />
              <span
                className="text-xs"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "#666660",
                }}
              >
                {foreground.toUpperCase()}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              className="text-xs font-semibold uppercase tracking-widest"
              style={{
                fontFamily: "var(--font-mono)",
                color: "#888880",
              }}
            >
              Fondo
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                className="h-10 w-10 cursor-pointer rounded-[10px] border-0 p-0.5"
                style={{ background: "transparent" }}
              />
              <span
                className="text-xs"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "#666660",
                }}
              >
                {background.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Margen */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-mono)", color: "#888880" }}
            >
              Margen
            </label>
            <span
              className="rounded-[6px] px-2 py-0.5 text-xs font-semibold"
              style={{
                fontFamily: "var(--font-mono)",
                background: "#0F0F0F",
                color: "#F2B705",
              }}
            >
              {padding}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="30"
            value={padding}
            onChange={(e) => setPadding(Number(e.target.value))}
            className="w-full cursor-pointer accent-[#F2B705]"
          />
          <div
            className="flex justify-between text-xs"
            style={{ color: "#888880", fontFamily: "var(--font-mono)" }}
          >
            <span>0</span>
            <span>30</span>
          </div>
        </div>

        {/* Micro QR badge */}
        {kind === "microqrcode" && (
          <div
            className="flex items-start gap-2 rounded-[10px] p-3 text-sm"
            style={{ background: "#fef9e0", color: "#c99404" }}
          >
            <Info size={15} className="mt-0.5 flex-shrink-0" />
            <p style={{ fontFamily: "var(--font-body)", fontSize: 13 }}>
              Micro QR es ideal para textos muy cortos (máx. 21 caracteres
              alfanuméricos). Si el contenido es largo, usa{" "}
              <strong>QR normal</strong>.
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div
            className="flex items-start gap-2 rounded-[10px] p-3 text-sm"
            style={{ background: "#fef2f2", color: "#dc2626" }}
          >
            <AlertTriangle size={15} className="mt-0.5 flex-shrink-0" />
            <p style={{ fontFamily: "var(--font-body)", fontSize: 13 }}>
              {error}
            </p>
          </div>
        )}
      </div>

      {/* ── Preview panel ── */}
      <div
        className="flex min-h-[500px] flex-col items-center justify-center rounded-[16px] p-6"
        style={{
          background: "#F5F3EE",
          border: "1.5px dashed #dedad2",
        }}
      >
        {loading ? (
          <div className="flex flex-col items-center gap-3">
            <div
              className="h-10 w-10 animate-spin rounded-full border-2 border-t-transparent"
              style={{ borderColor: "#dedad2", borderTopColor: "#F2B705" }}
            />
            <p
              className="text-sm"
              style={{ color: "#888880", fontFamily: "var(--font-mono)" }}
            >
              generando...
            </p>
          </div>
        ) : svg ? (
          <>
            {/* QR display */}
            <div
              className=""
              style={{
                background: "#fff",
                boxShadow:
                  "0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.05)",
              }}
              dangerouslySetInnerHTML={{ __html: svg }}
            />

            {/* Action buttons */}
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {/* Download SVG — primary */}
              <button
                onClick={downloadSVG}
                className="flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all hover:-translate-y-px"
                style={{
                  fontFamily: "var(--font-body)",
                  background: "#F2B705",
                  color: "#0F0F0F",
                  border: "none",
                  boxShadow: "0 4px 20px rgba(242,183,5,0.25)",
                }}
              >
                <Download size={15} />
                Descargar SVG
              </button>

              {/* Download PNG — secondary */}
              <button
                onClick={downloadPNG}
                className="flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all"
                style={{
                  fontFamily: "var(--font-body)",
                  background: "transparent",
                  color: "#F2B705",
                  border: "1.5px solid #F2B705",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "rgba(242,183,5,0.08)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "transparent";
                }}
              >
                <Download size={15} />
                Descargar PNG
              </button>

              {/* Copy SVG — ghost */}
              <button
                onClick={copySVG}
                className="flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all"
                style={{
                  fontFamily: "var(--font-body)",
                  background: "transparent",
                  color: copied ? "#17A078" : "#1a1a1a",
                  border: `1.5px solid ${copied ? "#17A078" : "#dedad2"}`,
                }}
              >
                {copied ? <CheckCheck size={15} /> : <Copy size={15} />}
                {copied ? "Copiado!" : "Copiar SVG"}
              </button>

              {/* Clear — ghost */}
              <button
                onClick={clear}
                className="flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all"
                style={{
                  fontFamily: "var(--font-body)",
                  background: "transparent",
                  color: "#888880",
                  border: "1.5px solid #dedad2",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor =
                    "#dc2626";
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "#dc2626";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor =
                    "#dedad2";
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "#888880";
                }}
              >
                <Trash2 size={15} />
                Limpiar
              </button>
            </div>

            {/* Kind badge */}
            <div className="mt-4">
              <span
                className="rounded-full px-3 py-1 text-xs"
                style={{
                  fontFamily: "var(--font-mono)",
                  background: "#0F0F0F",
                  color: "#17A078",
                  letterSpacing: "1px",
                }}
              >
                {kind === "qrcode" ? "qrcode" : "microqrcode"} ·{" "}
                {errorCorrection}
              </span>
            </div>
          </>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center gap-3 text-center">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-[16px]"
              style={{ background: "#e8e5de" }}
            >
              <QrCode size={28} color="#b8b4ab" />
            </div>
            <div>
              <p
                className="font-semibold"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "#1a1a1a",
                  fontSize: 15,
                }}
              >
                Aquí aparecerá tu código
              </p>
              <p
                className="mt-1 text-sm"
                style={{ color: "#888880", fontFamily: "var(--font-body)" }}
              >
                {text.trim()
                  ? "Generando..."
                  : "Ingresa texto o URL en el panel izquierdo"}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
