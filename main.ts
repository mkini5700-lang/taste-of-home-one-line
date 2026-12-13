import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Taste of Home: One Line, One Trick.
// Winner of an internal blind tournament (7 variants, full 21-pair round
// robin, 6-0): roast chicken. The trick is butter and garlic rubbed under
// the skin, basting twice — Grandma swears the third baste is luck.
// Revised after the tournament: added the smell of the dish ("smells like
// Sunday"), trimmed the repeated "roast", tightened the ending to 192 chars.
const entry =
  "Roast chicken, butter and garlic rubbed under the skin till it crackles and smells like Sunday, pan juices dripping on the potatoes — Grandma bastes it twice and swears the third time is luck.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
