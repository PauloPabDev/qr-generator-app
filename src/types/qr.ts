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
}
