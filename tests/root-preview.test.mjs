import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const root = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
const english = readFileSync(new URL("../dist/en/index.html", import.meta.url), "utf8");
const korean = readFileSync(new URL("../dist/ko/index.html", import.meta.url), "utf8");

test("root shares the English homepage preview before redirecting", () => {
  for (const key of ["og:title", "og:description", "og:image", "twitter:card", "twitter:image"]) {
    const tag = new RegExp(`<meta (?:property|name)="${key}" content="([^"]+)"`);
    assert.ok(english.match(tag), `English homepage must include ${key}`);
    assert.equal(root.match(tag)?.[1], english.match(tag)[1], key);
  }
  assert.ok(!root.includes("Redirecting to:"));
  const destination = root.match(/<meta http-equiv="refresh" content="0;url=([^"]+)"/)?.[1];
  assert.ok(destination?.endsWith("/en/"), "root must redirect to the English homepage");
  const canonical = english.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical) {
    assert.equal(destination, new URL(canonical).pathname);
    assert.ok(root.includes(`<link rel="canonical" href="${canonical}"`));
  }
  assert.ok(!english.includes('http-equiv="refresh"'));
  assert.ok(!korean.includes('http-equiv="refresh"'));
});
