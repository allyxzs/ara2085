
import { assess, DEMO_METHODS } from "./nucleo.ts";

// Deterministic SVG sink-column chart of demo scores.
export function chartSvg(): string {
  const s = assess(DEMO_METHODS);
  const lines: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 520" width="900" height="520">`,
    `<rect width="900" height="520" fill="#04140b"/>`,
    `<text x="40" y="48" fill="#f8fafc" font-family="sans-serif" font-size="26" font-weight="bold">ARA 2085 — sink columns by method score (demo)</text>`,
  ];
  s.items.forEach((it, i) => {
    const x = 60 + i * 135;
    const h = Math.round(it.score * 3.6);
    lines.push(`<rect x="${x}" y="${440 - h}" width="78" height="${h}" rx="14" fill="${i % 2 ? "#2dd4bf" : "#4ade80"}"/>`);
    lines.push(`<text x="${x + 8}" y="${428 - h}" fill="#bbf7d0" font-family="sans-serif" font-size="18" font-weight="bold">${it.score.toFixed(1)}</text>`);
    lines.push(`<text x="${x}" y="468" fill="#e2e8f0" font-family="sans-serif" font-size="13">${it.name.split(" ")[0]}</text>`);
    lines.push(`<text x="${x}" y="490" fill="#94a3b8" font-family="sans-serif" font-size="13">${it.effective_mt} Mt eff.</text>`);
  });
  lines.push("</svg>");
  return lines.join("\n") + "\n";
}
