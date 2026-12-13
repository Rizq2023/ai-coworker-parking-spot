// One line about working with an AI coworker, written for the
// AI Coworker One-Liner Sprint on make.fun.
//
// The sealed gate reads /output/entry.txt and only passes UTF-8
// text of 1 to 120 characters that is not only white space, so
// this program treats the line as data to be proven, not just
// printed: it validates the text against the gate's own limits,
// writes it, then reads the file back and refuses to exit clean
// if what landed on disk differs from what was meant to land.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "HR painted my AI coworker's name on a parking spot. It doesn't drive. " +
  "I got a $75 ticket for using it on its day off.";

const OUT = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 120;

function checkLine(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must stay a single line");
  }
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, gate wants 1..120`);
  }
}

function main(): void {
  checkLine(LINE);
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE + "\n", "utf8");
  const back = readFileSync(OUT, "utf8").replace(/\n$/, "");
  if (back !== LINE) {
    throw new Error("read-back does not match the entry line");
  }
  checkLine(back);
}

main();
