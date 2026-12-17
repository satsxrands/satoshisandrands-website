import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const page = read("src/app/terms/page.tsx").replace(/\s+/g, " ");

test("terms page names the operator and keeps consumer rights", () => {
  assert.match(page, /Tunelo \(Pty\) Ltd, registration 2026\/298503\/07/);
  assert.match(page, /not financial, investment, tax or legal advice/);
  assert.match(page, /Nothing in these terms takes away a right you have under the Consumer Protection Act/);
});

test("terms page is linked from the footer, the sitemap and the page dates", () => {
  assert.match(read("src/components/SiteFooter.tsx"), /"terms"/);
  assert.match(read("src/app/sitemap.ts"), /"terms"/);
  assert.match(read("src/lib/seo/page-dates.ts"), /"\/terms": "2026-12-17"/);
});
