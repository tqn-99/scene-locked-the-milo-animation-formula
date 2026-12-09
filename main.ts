import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// An animation formula (629 characters, max 1000) a studio could hand to
// a model, applied scene by scene to Milo the Orange Cat and the Rain
// Lantern. Locks the character (ginger tabby, green eyes, red scarf, 3:4
// proportions, seed 42), the sound (rain -18dB, lantern hum 220Hz, soft
// piano, no dialogue), and the look (teal-orange grade, warm lantern
// glow against cool rain), names the tool chain (Midjourney, Runway
// Gen-4, ElevenLabs, CapCut), and adds a drift rule. No links, no wallet
// addresses.
const SENTENCE =
  "CHARACTER LOCK (paste into every scene prompt): Milo, a ginger tabby cat, green eyes, red scarf, 3:4 body proportions, seed 42. STYLE: teal-orange grade, warm lantern glow against cool rain, 24fps, 16:9. SCENES: 1) Rainy street, Milo under an awning, slow push-in. 2) Milo finds a paper lantern in a puddle, low angle. 3) Lantern glows, Milo's face lit warm, rain softens. SOUND (all scenes): rain ambience -18dB, lantern hum 220Hz, soft piano, no dialogue. TOOLS: Midjourney (seed 42) for frames, Runway Gen-4 for motion, ElevenLabs for ambience, CapCut for grade. RULE: if the scarf or eye colour changes, regenerate that shot.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 1000
// characters, not only whitespace. Refuse to write an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 1000 || SENTENCE.trim().length === 0) {
  throw new Error(`Formula is ${SENTENCE.length} characters; gate requires 1 to 1000.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
