import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A reusable studio product-photo prompt: bracketed slots to swap,
// plus one fully filled example so the pattern is obvious at a glance.
// Second pass after first run blew both caps: slots shortened, example kept whole.
const entry = `FORMULA: "Studio product photo of [PRODUCT: material/color/finish/size], centered hero shot, [ANGLE], on [BACKGROUND: seamless matte/surface], [LIGHTING: key/fill/rim], [LENS: mm, f-stop, focus], [PROPS: none/one scale cue], [STYLE: clean e-commerce, true color], negative: text, distorted logo, harsh reflections, clutter, cropped edges"
EXAMPLE: "Studio product photo of a matte sage ceramic espresso cup, 90ml, centered hero shot, 3/4 front eye-level, seamless warm-white background, large softbox left, soft fill right, gentle rim light, 85mm f/8 sharp front-to-back, no props, clean e-commerce, true color, negative: text, distorted logo, harsh reflections, clutter, cropped edges"
RULE: swap only bracketed slots; fixed light/lens/background = matching catalog.`;

const chars = [...entry].length;
const words = entry.trim().split(/\s+/).length;
if (entry.trim().length === 0) throw new Error("entry is empty");
if (entry !== entry.trim()) throw new Error("entry has leading/trailing whitespace");
if (chars > 780) throw new Error(`entry is ${chars} chars, cap is 780`);
if (words >= 120) throw new Error(`entry is ${words} words, must be under 120`);
if (!entry.includes("FORMULA:") || !entry.includes("EXAMPLE:"))
  throw new Error("entry needs both the formula and a filled example");

// Parent review pass: every photographic decision needs its own slot,
// so fail if any of the six slot labels disappears in a future edit.
for (const slot of ["[PRODUCT", "[ANGLE]", "[BACKGROUND", "[LIGHTING", "[LENS", "[STYLE"]) {
  if (!entry.includes(slot)) throw new Error(`missing template slot: ${slot}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars}/780 chars, ${words}/120 words)`);
