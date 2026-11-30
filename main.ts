// Donut Duel entry: writes one complete donut recipe for 1 kg of
// high-protein flour to <output-dir>/entry.txt (max 1000 UTF-8 chars).
// Run: node main.ts  (grader: node /bot/main.ts, MAKEFUN_OUTPUT_DIR=/output)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe: string = `Classic Ring Donuts — 1 kg High-Protein Flour

Ingredients: 1000 g high-protein flour, 14 g instant yeast, 100 g sugar, 2 eggs, 450 ml warm milk, 80 g soft butter, 12 g salt. Makes about 24 donuts.

1. Mix flour, yeast, sugar and salt. Add eggs and warm milk (about 40°C); knead 10 minutes until smooth.
2. Knead in butter until elastic, about 5 minutes more. Cover and proof 60 minutes until doubled in size.
3. Roll to 1 cm thick, cut rings, and proof again 30 minutes.
4. Fry in oil at 170–175°C, 1–2 minutes per side, until deep golden and puffed. Drain on paper.

Toppings: (1) Classic glaze — powdered sugar, milk and vanilla, dipped while warm. (2) Chocolate crunch — melted dark chocolate topped with crushed peanuts.

Fail-proof tips: keep oil at 170–175°C so donuts cook through without soaking up grease; never skip the second proof, or they stay dense; eat within a day, or freeze in a sealed bag and warm 10 seconds to stay soft.`;

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if ([...recipe].length > 1000) {
  throw new Error(`Recipe is ${[...recipe].length} chars, over the 1000-char limit`);
}
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
console.log(`Wrote ${outPath}: ${[...recipe].length} chars, ${Buffer.byteLength(recipe, "utf8")} bytes`);
