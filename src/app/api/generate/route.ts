import { NextRequest, NextResponse } from "next/server";
import bwipjs from "bwip-js/node";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      text,
      kind = "qrcode",
      errorCorrection = "M",
      scale = 4,
      foreground = "000000",
      background = "ffffff",
      padding,
    } = body;

    if (!text || typeof text !== "string" || text.trim() === "") {
      return NextResponse.json(
        { error: "Debes ingresar un texto o URL." },
        { status: 400 }
      );
    }

    if (!["qrcode", "microqrcode"].includes(kind)) {
      return NextResponse.json(
        { error: "Tipo de código no válido." },
        { status: 400 }
      );
    }

    if (kind === "microqrcode" && errorCorrection === "H") {
      return NextResponse.json(
        { error: "Micro QR no soporta el nivel de corrección H. Usa L, M o Q." },
        { status: 400 }
      );
    }

    const pad = padding !== undefined
      ? Math.min(Math.max(Number(padding), 0), 30)
      : 8;

    const rawSvg = bwipjs.toSVG({
      bcid: kind,
      text: text.trim(),
      scale: Math.min(Math.max(Number(scale), 1), 10),
      barcolor: foreground.replace("#", ""),
      backgroundcolor: background.replace("#", ""),
      paddingleft: pad,
      paddingright: pad,
      paddingtop: pad,
      paddingbottom: pad,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ...({ eclevel: errorCorrection } as any),
    });

    // bwip-js emits only viewBox — inject width/height so browsers render at
    // the correct square size instead of defaulting to 300×150px.
    const vb = rawSvg.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
    const svg = vb
      ? rawSvg.replace("<svg ", `<svg width="${vb[1]}" height="${vb[2]}" `)
      : rawSvg;

    return NextResponse.json({ svg });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "No se pudo generar el código.";

    const isTooLong =
      message.toLowerCase().includes("too long") ||
      message.toLowerCase().includes("data too") ||
      message.toLowerCase().includes("capacity") ||
      message.toLowerCase().includes("exceed");

    return NextResponse.json(
      {
        error: isTooLong
          ? "El contenido es demasiado largo para Micro QR. Usa QR normal."
          : message,
      },
      { status: 500 }
    );
  }
}
