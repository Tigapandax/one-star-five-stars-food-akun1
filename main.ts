import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One-star alien review of Earth that still compliments the food.
// Built from parts so the sentence stays exactly one line.
const review = [
  "One star: your planet's gravity keeps dropping my luggage,",
  "the locals queue for everything,",
  "and yet the street noodles alone are worth the crash landing.",
].join(" ");

const outDir = process.env.OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

if (review.length < 1 || review.length > 200) {
  throw new Error(`entry length ${review.length} is outside the 1-200 gate`);
}

// The bounty wants exactly one sentence.
if ((review.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, review + "\n", "utf8");
console.log(review);
