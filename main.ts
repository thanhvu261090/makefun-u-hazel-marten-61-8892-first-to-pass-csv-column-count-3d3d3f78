// CSV column counter: one decimal field count per input line.
// Reads the only file in MAKEFUN_INPUT_DIR (fallback /input), named <id>.in,
// and writes MAKEFUN_OUTPUT_DIR (fallback /output)/<id>.out.
// A line ends only at LF (0x0A); every line, including the last and any
// empty first or last line, ends with LF, and no further line follows.
// Field count is 1 plus the commas outside double-quoted sections, so an
// empty line counts as 1. A double-quote anywhere toggles the in-quote
// flag, except that a double-quote immediately followed by another
// double-quote while inside quotes consumes both as one literal quote
// and the flag stays on. An unclosed quote keeps the flag on until the
// end of its line, then the flag resets for the next line.
// Scanning raw bytes is safe: comma, quote and LF are ASCII and UTF-8
// multibyte sequences never contain ASCII bytes, so BOM, NUL, VT, FF,
// U+0085, U+2028 and U+2029 are naturally ordinary line content.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const entries = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
if (entries.length !== 1) {
  throw new Error("expected exactly one .in file in input directory");
}
const inputName = entries[0];
const id = inputName.slice(0, -3);
const data: Buffer = readFileSync(join(inputDir, inputName));

// Single iterative pass over the whole file: no recursion, no per-line
// string splitting, so 500k lines, a 12MB file, a 1MB line, and tens of
// thousands of commas or quotes on one line all stay fast and linear.
let fields = 1;
let inQuotes = false;
const out: string[] = [];

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 0x0a) {
    // LF: end of line; reset for the next line.
    out.push(fields + "\n");
    fields = 1;
    inQuotes = false;
  } else if (b === 0x22) {
    // Double-quote.
    if (inQuotes && data[i + 1] === 0x22) {
      // Doubled quote inside quotes: one literal quote, flag stays on.
      i++;
    } else {
      inQuotes = !inQuotes;
    }
  } else if (b === 0x2c && !inQuotes) {
    // Comma outside quotes starts a new field.
    fields++;
  }
  // All other bytes are ordinary content.
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, id + ".out"), out.join(""));
