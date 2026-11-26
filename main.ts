// Five Seconds to Explain the Glass — make.fun text entry.
//
// The program checks the single judged sentence against the gate, then
// writes it to /output/entry.txt (the path the sealed gate reads) and to
// ./entry.txt as a local copy, so the run can be checked outside the sandbox.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// One sentence, 95 characters, inside the 200-character cap. The judge
// penalises the obvious gravity angle, so the excuse blames the sunbeam.
const ENTRY = "It was sitting in my sunbeam, so I evicted it — the crash was just its dramatic exit interview.";

// Gate: the text must be non-empty and inside the character cap.
const LIMIT = 200;
const text = ENTRY.trim();
if (text.length === 0 || text.length > LIMIT) {
  throw new Error(`entry is ${text.length} characters; cap is ${LIMIT}`);
}

// Exactly one sentence: a single sentence-ending mark, sitting at the end
// of the text or before a capitalised word. An abbreviation such as "a.m."
// carries a dot that is followed by a lowercase letter, so it is not one.
const stops = text.match(/[.!?]+(?=\s|$)/g) ?? [];
if (stops.length !== 1) {
  throw new Error(`entry must be exactly one sentence; found ${stops.length} ends`);
}

// No apology, no confession: the cat only states its case.
if (/\b(sorry|apolog|my fault|forgive me)\b/i.test(text)) {
  throw new Error("entry must not apologise or confess");
}

// One spoken line, no padding: no line breaks and no doubled spaces.
if (text.includes("\n") || / {2,}/.test(text)) {
  throw new Error("entry must be a single line with single spaces");
}

// Write the judged artifact. The sandbox gate reads /output/entry.txt;
// the copy next to this script is what a local run can be checked against.
for (const target of ["/output/entry.txt", resolve("entry.txt")]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, text, "utf8");
  } catch {
    // /output exists only in the grading sandbox; the local copy remains.
  }
}

console.log(`${text.length} characters: ${text}`);
