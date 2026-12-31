/**
 * The version a document states about the pack is the version in VERSION.
 *
 * PROJECT.md said "Version 1.1.0" and "Version 1.0.0 ... frozen as the v1.0 baseline" while VERSION
 * read 1.2.0. A restated version is a second source that drifts; this test reads the one source.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const VERSION = read("VERSION").trim();

for (const file of ["PROJECT.md", "README.md"]) {
  test(`${file} states no pack version other than VERSION (${VERSION})`, () => {
    const stated = [...read(file).matchAll(/(?:^|\n)\s*Version (\d+\.\d+\.\d+)/g)].map((m) => m[1]);
    for (const v of stated) assert.equal(v, VERSION, `${file} states 'Version ${v}' but VERSION is ${VERSION}`);
  });
}
