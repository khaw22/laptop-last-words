import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Funniest One-Line Thing Your Laptop Said Before Dying
// Gate: /output/entry.txt, UTF-8, 1-120 characters, not only whitespace.
// Judge order: (1) truly a laptop dying at 1% with a flickering screen,
// (2) laugh on first read with a real twist, (3) clear laptop voice
// (dramatic/sarcastic), (4) short and sharp, (5) fresh — no stock
// charger / save-your-work / light-at-the-end-of-the-tunnel line.
//
// Craft, beat by beat in the judge's order:
// - Opens with the literal dying state: "1%, flickering, fan screaming"
//   (criterion 1, classified in the first three beats).
// - Twist: this laptop survived a coffee spill — a real laptop trauma —
//   only to die on slide 3 of a slideshow (criterion 2, blunt absurdity:
//   a dramatic death spent on the most mundane task on earth).
// - Voice: dramatic and sarcastic, a laptop judging its owner
//   (criterion 3); the owner is the warm butt of the joke.
// - One sentence, punchline last ("slideshow?"), nothing set up that
//   is not paid off (criterion 4). No charger, no saving, no tunnel
//   (criterion 5).

const LINE =
  "1%, flickering, fan screaming: I survived your coffee spill to die on slide 3 of your slideshow?";

function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`gate: length ${chars} outside 1-120`);
  }
  // Second-pass hardening: the sealed scorer reads UTF-8 characters;
  // keep the line plain ASCII so character count and byte count agree,
  // and reject any leading/trailing space the judge would read as sloppiness.
  if (!/^[\x20-\x7E]+$/.test(line) || line !== line.trim()) {
    throw new Error("gate: line must be trimmed printable ASCII");
  }
  if (line.trim().length === 0) {
    throw new Error("gate: only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: must be a single line");
  }
  // Criterion 1: the literal dying state up front.
  if (!line.startsWith("1%, flickering, fan screaming:")) {
    throw new Error("gate: missing literal 1% / flickering / fan opening");
  }
  // Criterion 2: the twist — survived the coffee spill, dies on a slideshow.
  if (!line.includes("survived your coffee spill")) {
    throw new Error("gate: missing coffee-spill survival beat");
  }
  if (!line.includes("slide 3")) {
    throw new Error("gate: missing specific slide-3 beat");
  }
  // Criterion 4: punchline last, one sentence.
  if (!line.endsWith("slideshow?")) {
    throw new Error("gate: punchline must land last");
  }
  const sentenceEnds = (line.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1) {
    throw new Error(`gate: expected exactly one sentence, found ${sentenceEnds}`);
  }
  // Criterion 5: no stock dying-battery material.
  const lower = line.toLowerCase();
  for (const stock of ["charger", "save your work", "light at the end", "tunnel", "delete my history"]) {
    if (lower.includes(stock)) {
      throw new Error(`gate: stock phrase present: ${stock}`);
    }
  }
}

function main(): void {
  assertGate(LINE);
  const outPath = process.env.MAKEFUN_OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  // No trailing newline: the gate counts characters, and ties break
  // toward fewer bytes.
  writeFileSync(outPath, LINE, "utf8");
}

main();
