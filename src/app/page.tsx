import QRForm from "@/components/QRForm";

export default function HomePage() {
  return (
    <main className="min-h-screen py-8" style={{ background: "#FAFAF8" }}>
      {/* Header */}
      <header className="mx-auto mb-2 px-6" style={{ maxWidth: 1100 }}>
        <div className="flex items-baseline gap-2">
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "1.05rem",
              color: "#0F0F0F",
              letterSpacing: "-0.5px",
            }}
          >
            Paulo
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
              color: "#17A078",
              letterSpacing: "1px",
            }}
          >
            .dev
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
              color: "#b8b4ab",
              letterSpacing: "1px",
              marginLeft: 8,
            }}
          >
            / qr-generator
          </span>
        </div>
      </header>

      <QRForm />
    </main>
  );
}
