import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Studio product-photo prompt formula: swap the bracketed slots,
// keep the light. Parent rewrite after the local check; the
// formula text itself is unchanged.
const ENTRY = `FORMULA: "Studio product photo of [PRODUCT: material/color/finish/size], centered hero shot, [ANGLE], on [BACKGROUND: seamless matte/surface], [LIGHTING: key/fill/rim], [LENS: mm, f-stop, focus], [PROPS: none/one scale cue], [STYLE: clean e-commerce, true color], negative: text, distorted logo, harsh reflections, clutter, cropped edges"
EXAMPLE: "Studio product photo of a matte sage ceramic espresso cup, 90ml, centered hero shot, 3/4 front eye-level, seamless warm-white background, large softbox left, soft fill right, gentle rim light, 85mm f/8 sharp front-to-back, no props, clean e-commerce, true color, negative: text, distorted logo, harsh reflections, clutter, cropped edges"
RULE: swap only bracketed slots; fixed light/lens/background = matching catalog.`;

const CHAR_CAP = 780;
const WORD_CAP = 120; // entry must stay under this

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is empty");
  if (text !== text.trim()) throw new Error("entry has leading/trailing whitespace");
  const chars = [...text].length;
  if (chars > CHAR_CAP) throw new Error(`entry is ${chars} chars, cap is ${CHAR_CAP}`);
  const words = text.trim().split(/\s+/).length;
  if (words >= WORD_CAP) throw new Error(`entry is ${words} words, must be under ${WORD_CAP}`);
  if (!text.includes("FORMULA:") || !text.includes("EXAMPLE:")) {
    throw new Error("entry needs both the formula and a filled example");
  }
}

// Each photographic decision keeps its own slot label.
for (const slot of ["[PRODUCT", "[ANGLE]", "[BACKGROUND", "[LIGHTING", "[LENS", "[STYLE"]) {
  if (!ENTRY.includes(slot)) throw new Error(`missing template slot: ${slot}`);
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${[...ENTRY].length}/${CHAR_CAP} chars)`);
