// Text to PDF, shared by "Text → PDF" and "Word → PDF".
//
// The built-in PDF fonts only cover Western European letters, so Arabic,
// Chinese, Cyrillic, emoji and so on used to fail outright. Text those fonts can
// write stays real, selectable text. Anything else is drawn by the browser,
// which handles every script and right-to-left layout, and placed as page images.
import type { PDFFont } from "pdf-lib";

type Options = { mono: boolean; size: number; margin: number; lineHeight: number; gap: number };

const PAGE_W = 595;
const PAGE_H = 842;
const SCALE = 2.5;
const RTL = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
const LETTER = /\p{L}/u;

function wrap(text: string, max: number, measure: (s: string) => number): string[] {
  if (measure(text) <= max) return [text];
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/(?<=\s)/)) {
    if (measure((line + word).trimEnd()) <= max) {
      line += word;
      continue;
    }
    if (line) lines.push(line.trimEnd());
    line = "";
    // A single word wider than the page is cut by character.
    for (const ch of word) {
      if (line && measure(line + ch) > max) {
        lines.push(line);
        line = ch;
      } else line += ch;
    }
  }
  if (line.trim()) lines.push(line.trimEnd());
  return lines;
}

function canEncode(font: PDFFont, text: string): boolean {
  try {
    font.encodeText(text);
    return true;
  } catch {
    return false;
  }
}

export async function textToPdf(source: string, o: Options): Promise<Blob> {
  const { PDFDocument, StandardFonts } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(o.mono ? StandardFonts.Courier : StandardFonts.Helvetica);
  const paragraphs = source
    .replace(/^\uFEFF/, "")
    .replace(/\t/g, "    ")
    .split(/\r\n|\r|\n/)
    // eslint-disable-next-line no-control-regex
    .map((p) => p.replace(/[\u0000-\u001F\u007F]/g, ""));
  const max = PAGE_W - o.margin * 2;
  const toBlob = async () =>
    new Blob([(await doc.save()) as BlobPart], { type: "application/pdf" });

  if (paragraphs.every((p) => canEncode(font, p))) {
    let page = doc.addPage([PAGE_W, PAGE_H]);
    let y = PAGE_H - o.margin;
    for (const p of paragraphs) {
      for (const line of wrap(p, max, (s) => font.widthOfTextAtSize(s, o.size))) {
        if (y < o.margin) {
          page = doc.addPage([PAGE_W, PAGE_H]);
          y = PAGE_H - o.margin;
        }
        page.drawText(line, { x: o.margin, y, size: o.size, font });
        y -= o.lineHeight;
      }
      y -= o.gap;
    }
    return toBlob();
  }

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(PAGE_W * SCALE);
  canvas.height = Math.round(PAGE_H * SCALE);
  const ctx = canvas.getContext("2d")!;
  const start = () => {
    ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, PAGE_W, PAGE_H);
    ctx.fillStyle = "#000";
    ctx.font = `${o.size}px ${o.mono ? "ui-monospace, Menlo, Consolas, monospace" : "system-ui, Arial, sans-serif"}`;
  };
  const flush = async () => {
    const png: Blob = await new Promise((resolve, reject) =>
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Encode failed"))), "image/png"),
    );
    const img = await doc.embedPng(await png.arrayBuffer());
    doc.addPage([PAGE_W, PAGE_H]).drawImage(img, { x: 0, y: 0, width: PAGE_W, height: PAGE_H });
  };
  start();
  let y = o.margin + o.size;
  for (const p of paragraphs) {
    const rtl = RTL.test(LETTER.exec(p)?.[0] ?? "");
    ctx.direction = rtl ? "rtl" : "ltr";
    ctx.textAlign = rtl ? "right" : "left";
    for (const line of wrap(p, max, (s) => ctx.measureText(s).width)) {
      if (y > PAGE_H - o.margin) {
        await flush();
        start();
        y = o.margin + o.size;
      }
      ctx.fillText(line, rtl ? PAGE_W - o.margin : o.margin, y);
      y += o.lineHeight;
    }
    y += o.gap;
  }
  await flush();
  return toBlob();
}
