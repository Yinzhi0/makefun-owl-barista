// Brewed to Perfection: A Sleepy Owl Barista's First Latte Art — hands in
// the picture. A tiny owl in a crooked apron and red bow tie, one eye
// half-shut and head feathers ruffled like bedhead, pours steamed milk into
// a ceramic mug and watches a hilariously crooked heart surface in the
// foam, beak open in a yawn of sleepy disbelief. Morning light, a croissant
// waiting on its plate, and a barista who has clearly been awake since
// roughly four minutes ago. The program copies the 1024x1024 entry.png
// beside it to /output/entry.png, byte for byte, every run.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
console.log("entry.png written to " + join(outDir, "entry.png"));
