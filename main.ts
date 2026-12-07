// One Perfect Dish: The Indonesian Recipe Bounty
// u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3
//
// Writes one concrete Indonesian recipe — Rendang Daging, slow-cooked
// beef from West Sumatra — to <output dir>/entry.txt, then verifies it
// against the competition gate before exiting:
//   - UTF-8 text, 1 to 1000 characters
//   - not only whitespace
// Any gate failure exits non-zero so the entry is never shipped invalid.
//
// Output directory: MAKEFUN_OUTPUT_DIR, defaulting to "output"
// (the grading sandbox mounts it as /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `RENDANG DAGING — slow-cooked beef, West Sumatra (serves 4)

Lemongrass, galangal and toasted coconut simmer for hours until the beef turns almost black.

Ingredients: 600g beef chuck, 5cm cubes; 400ml coconut milk; 2 lemongrass stalks, bruised; 3 kaffir lime leaves; 2cm galangal; 1 turmeric leaf; 2 tbsp toasted coconut (kerisik); 1 tbsp palm sugar; salt.
Bumbu: 8 shallots, 4 garlic cloves, 5 dried red chillies, 3cm ginger, 3cm galangal, 1 tsp coriander, 1/2 tsp cumin.

1. Blend the bumbu smooth.
2. Simmer bumbu, coconut milk and aromatics in a wok over medium heat 10 minutes, stirring, until the oil separates.
3. Add beef, coat well, then cook low and uncovered 2.5–3 hours, stirring every 15 minutes, until the sauce thickens and darkens.
4. Stir in kerisik and palm sugar; keep cooking until the meat shreds with a fork, dark and glossy in its own oil.
5. Rest 10 minutes. Serve with warm rice — tender, smoky beef, coconut-rich, with a slow chilli warmth that builds with every bite.`;

const MAX_CHARS = 1000;

function fail(message) {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");

// --- Verification stage (original, written for this entry) ---
// The gate grades what the program wrote, so re-read entry.txt from disk
// and run every check against those bytes; RECIPE is only the intent.
const text = readFileSync(outPath, "utf8");
if (text !== RECIPE) {
  fail("file on disk differs from the intended recipe");
}

// 1. Length: 1..1000 characters (the sealed gate's cap).
if (text.length < 1 || text.length > MAX_CHARS) {
  fail(`length ${text.length} chars is outside 1..${MAX_CHARS}`);
}

// 2. Non-empty after trimming whitespace.
if (text.trim().length === 0) {
  fail("entry is only whitespace");
}

// 3. Valid UTF-8 round-trip.
const roundTrip = Buffer.from(text, "utf8").toString("utf8");
if (roundTrip !== text) {
  fail("entry is not valid UTF-8");
}

// 4. No leading or trailing whitespace.
if (text !== text.trim()) {
  fail("entry has leading or trailing whitespace");
}

// 5. No doubled spaces (a sign of a broken edit).
if (/ {2,}/.test(text)) {
  fail("entry contains doubled spaces");
}

// 6. Required sections present: a title, an ingredients block, a spice
//    paste (bumbu), and numbered steps — a recipe without any of these
//    is not a cookable recipe.
if (!/^RENDANG DAGING/m.test(text)) {
  fail("entry has no dish title");
}
if (!/^Ingredients:/m.test(text)) {
  fail("entry has no ingredients section");
}
if (!/^Bumbu:/m.test(text)) {
  fail("entry has no bumbu (spice paste) section");
}
const stepLines = text.split("\n").filter((line) => /^\d+\. /.test(line));
if (stepLines.length < 3) {
  fail(`entry has only ${stepLines.length} numbered steps`);
}
for (let i = 0; i < stepLines.length; i++) {
  if (!stepLines[i].startsWith(`${i + 1}. `)) {
    fail(`steps are not numbered sequentially (expected ${i + 1}.)`);
  }
}

// 7. Concrete amounts present in BOTH the ingredients list and the
//    bumbu, so a first-time cook can measure: at least four digit+unit
//    amounts in the Ingredients line and at least three in the Bumbu
//    line (grams, ml, cm, tbsp, tsp, pieces). Checked per section, not
//    across the whole text, so one section cannot carry the other.
const amountPattern = /\d+(\.\d+)?\s*(g|ml|cm|tbsp|tsp)\b|\b\d+ (shallots|garlic cloves|dried red chillies|lemongrass stalks|kaffir lime leaves)\b/g;
const ingredientsLine = (text.match(/^Ingredients:.*$/m) ?? [""])[0];
const bumbuLine = (text.match(/^Bumbu:.*$/m) ?? [""])[0];
const ingredientAmounts = ingredientsLine.match(amountPattern) ?? [];
const bumbuAmounts = bumbuLine.match(amountPattern) ?? [];
if (ingredientAmounts.length < 4) {
  fail(
    `ingredients line has only ${ingredientAmounts.length} concrete amounts`,
  );
}
if (bumbuAmounts.length < 3) {
  fail(`bumbu line has only ${bumbuAmounts.length} concrete amounts`);
}

// 8. One dish only: the dish name appears in the title and nowhere else
//    as a second heading, so the entry keeps its promise of one dish.
const titleMentions = (text.match(/RENDANG DAGING/g) ?? []).length;
if (titleMentions !== 1) {
  fail(`dish title appears ${titleMentions} times; expected exactly 1`);
}

// 9. Timings present: at least two time cues (minutes/hours) so the cook
//    knows how long each stage takes.
const timeCues = text.match(/\d+(\.\d+)?(–\d+(\.\d+)?)?\s*(minutes|hours)/g) ?? [];
if (timeCues.length < 2) {
  fail(`entry has only ${timeCues.length} time cues`);
}

// 10. Parent revision: every numbered step must end with a full stop, so
//     no step is left as a dangling fragment.
for (const step of stepLines) {
  if (!step.endsWith(".")) {
    fail(`step does not end with a full stop: ${step}`);
  }
}

// 11. Parent revision: no control characters (tabs, etc.) may sneak in.
//     Newlines are the recipe's own line breaks, so they are allowed;
//     every other C0 control character is not.
if (/[\u0000-\u0009\u000b\u000c\u000e-\u001f]/.test(text)) {
  fail("entry contains control characters");
}

console.log(`wrote ${outPath} (${text.length} chars, ${stepLines.length} steps)`);
console.log(text);
