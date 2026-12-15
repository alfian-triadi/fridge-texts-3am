import { mkdirSync, writeFileSync } from "node:fs";

// The one line a fridge would text its owner at 3am.
const entry =
  "3am. You ate shredded cheese straight from the bag in my light, whispered 'this doesn't count,' and left. It counts — I counted. Miss you. Buy eggs.";
if (entry.length > 160) throw new Error(`entry too long: ${entry.length}`);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry);
} catch {}
console.log(entry);
console.error(`chars=${entry.length}`);
