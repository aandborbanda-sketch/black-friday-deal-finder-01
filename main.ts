// Black Friday Deal Finder — the hand-in program for this make.fun bounty
// (Node 22, standard library only).
//
// What lives here: the site itself is the app/ folder next to this file —
// plain static files (HTML, CSS and ES modules, no build step) that any
// browser opens at app/index.html. Nothing the site runs, styles or shows
// is fetched over the network; all 27 deals live in app/data.js, each with
// its store link, sale price, usual price and the time it was checked.
//
// What this file does: it gathers the entry for grading. It copies app/
// and screenshots/ into the output directory (MAKEFUN_OUTPUT_DIR when set,
// otherwise /output) and writes dossier.json there using the vendored
// make.fun library. vendor/makefun-frontend.ts is left exactly as the kit
// shipped it, because the scorer requires the dossier to be byte for byte
// what its own copy of that library writes.
//
// The numbers handed to buildDossier are the scorer's own caps (from its
// gate.json): at most 4 screenshots of 256 KiB each, at most 993 files and
// directories in app/ and 16 MiB of app files, and a 163840-byte budget for
// the dossier's source text.
//
// To look at the site while developing: `node serve.ts`, then open
// http://localhost:8080.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });

const shots = join(here, "screenshots");
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(shots)) {
  cpSync(shots, join(out, "screenshots"), { recursive: true });
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, dossierCaps),
);
