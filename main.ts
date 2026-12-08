// One Packet, One Genius Upgrade — make.fun entry.
// A program in a new repository (main.ts) writes one text to /output/entry.txt:
// one vivid sentence (<=180 chars) naming the single best real-world upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl.
// The upgrade: emulsify the broth with the noodles' own starchy cooking water,
// reserved before draining — a chef's trick that costs nothing, needs nothing
// bought, and turns thin packet broth glossy and silky like a slow-cooked tonkotsu.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Before draining, whisk a ladle of the noodles' own starchy water back into the broth until it turns glossy and silky, clinging to every strand like a slow-cooked tonkotsu.";

// The gate only accepts 1–180 characters of non-blank UTF-8 text in one
// sentence: refuse to write anything that would fail it, rather than
// shipping a line the judge never sees.
if (LINE.length < 1 || LINE.length > 180 || !LINE.trim()) {
  throw new Error(`entry line must be 1-180 characters, got ${LINE.length}`);
}
if (LINE.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("entry line must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
