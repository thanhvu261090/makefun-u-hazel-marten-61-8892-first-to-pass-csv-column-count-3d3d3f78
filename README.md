[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/thanhvu261090/makefun-u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/thanhvu261090/makefun-u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

# CSV Column Count

Entry for the make.fun bounty `u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78` ($2 USDC, top 1).

## What it does

`main.ts` (Node.js 22, standard library only) reads the only `<id>.in` file in `MAKEFUN_INPUT_DIR` (fallback `/input`) and writes `MAKEFUN_OUTPUT_DIR/<id>.out` (fallback `/output`). For each input line it reports the CSV field count as a decimal number followed by LF.

## Rules

- A line ends only at LF (0x0A). Every line, including the last and any empty first or last line, ends with LF; there is no CR, and characters such as VT, FF, U+0085, U+2028, U+2029, BOM and NUL are ordinary line content.
- Field count is 1 plus the commas outside double-quoted sections, so an empty line counts as 1.
- A double-quote anywhere toggles the in-quote flag, except that a double-quote immediately followed by another double-quote while inside quotes consumes both as one literal quote and the flag stays on.
- An unclosed quote keeps the flag on until the end of its line; the flag resets on the next line.

## Approach

A single iterative pass over the raw input bytes tracks the field count and the in-quote flag. Comma, quote and LF are ASCII, and UTF-8 multibyte sequences never contain ASCII bytes, so byte scanning is exact for any text content. No recursion and no per-line string splitting keep 500k lines, a 12MB file, a 1MB line, and tens of thousands of commas or quotes on one line fast and linear.

## License

MIT — see `LICENSE`.
