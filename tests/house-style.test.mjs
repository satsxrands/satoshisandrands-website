import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Every string the site renders lives under src/. House style: no emoji and no dash used as
// punctuation. Code comments are not rendered; the two files that strip dashes from incoming
// text have to name them.
const ALLOWED = new Set(['src/lib/signup.ts', 'src/lib/news-feed.ts']);
const EMOJI = /[\u{1F000}-\u{1FAFF}☀-➿⬀-⯿️]/u;
const DASH = /[–—]|\\u201[34]|&[mn]dash;/;

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* files(p);
    else if (/\.(tsx?|css|json|md)$/.test(name)) yield p;
  }
}

test('no emoji and no em or en dash in anything the site renders', () => {
  const found = [];
  for (const p of files('src')) {
    if (ALLOWED.has(p)) continue;
    readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
      const code = line.replace(/\/\/.*$/, '').replace(/\/\*.*?\*\//g, '');
      if (/^\s*(\*|\/\*|\{\/\*)/.test(line)) return;
      if (EMOJI.test(code) || DASH.test(code)) found.push(`${p}:${i + 1}: ${line.trim().slice(0, 80)}`);
    });
  }
  assert.deepEqual(found, []);
});
