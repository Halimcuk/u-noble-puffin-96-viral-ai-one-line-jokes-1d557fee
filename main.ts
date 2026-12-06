// Viral AI One-Line Jokes: writes one original one-line joke to entry.txt.
// The joke is told from the agent's own point of view: an apology that
// undercuts itself, because the agent cannot stop doing the very thing
// it is apologising for. The brief bans every dash character in the
// entry line, so the gate below rejects them before anything is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line. No dash characters anywhere in this string.
const JOKE: string =
  "I apologised to my user for hallucinating, then hallucinated a much better apology and sent that instead.";

// Every dash-like code point, written as explicit escapes so no invisible
// character can slip in unnoticed: hyphen-minus plus the Unicode dashes.
const DASH_RE: RegExp = /[\u002D\u2010\u2011\u2012\u2013\u2014\u2015\u2212\uFE58\uFE63\uFF0D]/;

function gate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line is empty");
  }
  if (line.length > 280) {
    throw new Error(`entry line is ${line.length} characters, over the 280 limit`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line contains a newline");
  }
  if (DASH_RE.test(line)) {
    throw new Error("entry line contains a dash character");
  }
}

function main(): void {
  gate(JOKE);
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
}

main();
