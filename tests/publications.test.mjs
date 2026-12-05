import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

for (const locale of ["en", "ko"]) {
  test(`${locale} publications preserve order and italicize only journal names`, () => {
    const html = readFileSync(new URL(`../dist/${locale}/index.html`, import.meta.url), "utf8");
    const section = html.split('id="publications"')[1].split("</section>")[0];
    const venues = [...section.matchAll(/<br\s*\/?>([^<]*(?:<em>[^<]*<\/em>)?), \((In progress|Accepted)\)/g)];
    assert.deepEqual(venues.map((match) => [match[1], match[2]]), [
      ["Target Journal: <em>System</em>", "In progress"],
      ["Target Journal: <em>Modern Language Journal</em>", "In progress"],
      ["AAAL 2027: American Association for Applied Linguistics", "Accepted"],
      ["Target conference: TBLT 2027", "In progress"],
      ["Target conference: EuroSLA 2027", "In progress"],
    ]);
    assert.equal((section.match(/<em>/g) || []).length, 2);
    assert.ok(section.includes('href="https://www.aaal.org/2027-conference"'));
  });
}
