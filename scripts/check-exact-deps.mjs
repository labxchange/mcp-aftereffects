// Fails when a direct dependency in package.json uses a version range.
// Exact versions plus the sha512 integrity hashes in package-lock.json mean
// `npm ci` installs only what a reviewer has already seen; a range would let
// the next lockfile refresh pull in an unreviewed release.
import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const exact = /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/;
const bad = [];
for (const field of ["dependencies", "devDependencies", "optionalDependencies"]) {
  for (const [name, spec] of Object.entries(pkg[field] ?? {})) {
    if (!exact.test(spec)) bad.push(`${field}.${name}: "${spec}"`);
  }
}
if (bad.length > 0) {
  console.error("package.json must pin exact versions (no ^, ~, *, ranges or tags):");
  for (const line of bad) console.error(`  ${line}`);
  process.exit(1);
}
console.log("All direct dependencies are pinned to exact versions.");
