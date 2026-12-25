import * as fs from "fs";

const indir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outdir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const names = fs.readdirSync(indir);
if (names.length === 0) {
  process.exit(0);
}
const inName = names[0];
const base = inName.endsWith(".in") ? inName.slice(0, -3) : inName;

const input: Buffer = fs.readFileSync(`${indir}/${inName}`);
const n = input.length;
const out = Buffer.allocUnsafeSlow(n); // output never exceeds input
let wi = 0;
let atLineStart = true;
let pendingBlank = false;

const SP = 0x20; // space
const TB = 0x09; // tab
const LF = 0x0a;

// Blank = space (0x20) or tab (0x09) ONLY. Not \s, not Unicode spaces, not \v/\f/0xA0.
// LF preserved exactly. Leading/trailing blank runs of a line removed; internal run -> one space.
// Line of blanks alone -> empty line (LFs already emitted). Empty input -> empty output.
for (let i = 0; i < n; i++) {
  const c = input[i];
  if (c === LF) {
    out[wi++] = LF;
    atLineStart = true;
    pendingBlank = false;
  } else if (c === SP || c === TB) {
    if (!atLineStart) pendingBlank = true; // leading blanks skipped
  } else {
    if (pendingBlank) {
      out[wi++] = SP; // internal run -> one space
      pendingBlank = false;
    }
    out[wi++] = c;
    atLineStart = false;
  }
}
// trailing pending blank at EOF dropped (trailing blank of last line removed)

fs.mkdirSync(outdir, { recursive: true });
fs.writeFileSync(`${outdir}/${base}.out`, out.subarray(0, wi));
process.exit(0);
