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

// "Version 1.2.0", "version: 1.2.0", "**Version 1.2.0**" or "version v1.2.0", anywhere in a line.
const STATEMENT = /\bversion:?\s+\**v?(\d+\.\d+\.\d+)/gi;

for (const file of ["PROJECT.md", "README.md"]) {
  test(`${file} states the pack version, and only VERSION (${VERSION})`, () => {
    const stated = [...read(file).matchAll(STATEMENT)].map((m) => m[1]);
    assert.ok(stated.length > 0, `${file} no longer states a version, so this check would pass vacuously`);
    for (const v of stated) assert.equal(v, VERSION, `${file} states 'version ${v}' but VERSION is ${VERSION}`);
  });
}
