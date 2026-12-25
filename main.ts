import * as fs from "fs";

// Whitespace Squeezer: squeeze/trim blanks (space 0x20 and tab 0x09 only) per line.
// Reads /input/<id>.in, writes /output/<id>.out, exits 0.
// Blank = space or tab only (never \s, never Unicode spaces, never \v/\f/0xA0).
// LF preserved exactly; leading/trailing blank runs of a line removed; internal
// run -> one space; blank-only line -> empty line; empty input -> empty output.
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

const SP = 0x20;
const TB = 0x09;
const LF = 0x0a;

for (let i = 0; i < n; i++) {
  const c = input[i];
  if (c === LF) {
    out[wi++] = LF;
    atLineStart = true;
    pendingBlank = false;
  } else if (c === SP || c === TB) {
    // leading blanks (atLineStart) are dropped; otherwise remember one pending space
    if (!atLineStart) {
      pendingBlank = true;
    }
  } else {
    if (pendingBlank) {
      out[wi++] = SP; // internal blank run -> one space
      pendingBlank = false;
    }
    out[wi++] = c;
    atLineStart = false;
  }
}
// a trailing pending blank at EOF is dropped (trailing blank of last line removed)

fs.mkdirSync(outdir, { recursive: true });
fs.writeFileSync(`${outdir}/${base}.out`, out.subarray(0, wi));
process.exit(0);
