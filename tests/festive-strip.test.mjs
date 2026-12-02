import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// December dressing: a greeting strip at the very top of every page and a band
// of lights under each page's top header, both gated in CSS on the
// body[data-christmas] attribute ChristmasTheme owns. No second date check.
const read = (p) => readFileSync(p, 'utf8');

const LONG = 'Merry Christmas from SatoshisAndRands. Enjoy the break, the tax calculators will still be here in January.';
const SHORT = 'Merry Christmas from SatoshisAndRands.';
const ACCENT = 'Geseënde Kersfees';

test('FestiveStrip carries the exact long and short copy and the Afrikaans accent', () => {
  const src = read('src/components/FestiveStrip.tsx');
  assert.ok(src.includes(`<span className="festive-strip-long">${LONG}</span>`));
  assert.ok(src.includes(`<span className="festive-strip-short" aria-hidden="true">${SHORT}</span>`));
  assert.ok(src.includes(`<em className="festive-strip-accent">${ACCENT}</em>`));
  assert.match(src, /<div className="festive-strip" role="note" aria-label="Season's greetings">/);
});

test('FestiveStrip has no em or en dashes and no emoji', () => {
  const src = read('src/components/FestiveStrip.tsx');
  assert.doesNotMatch(src, /[\u2013\u2014]/);
  assert.doesNotMatch(src, /\p{Extended_Pictographic}/u);
});

test('FestiveLights is one hidden decorative band', () => {
  const src = read('src/components/FestiveStrip.tsx');
  assert.match(src, /export function FestiveLights\(\)\s*\{\s*return <div className="festive-lights" aria-hidden="true" \/>;/);
});

test('the strip sits at the very top of every page, before the top stripe', () => {
  const src = read('src/app/layout.tsx');
  assert.match(src, /<ChristmasTheme \/>\s*<FestiveStrip \/>/);
  const strip = src.indexOf('<FestiveStrip />');
  assert.ok(strip > 0 && strip < src.indexOf('<NdebeleStripe height={14} />'));
});

test('the homepage hangs the lights from the price ticker, not the nav', () => {
  const ticker = read('src/components/home/HomeTicker.tsx');
  assert.match(ticker, /<div className="hv2-ticker relative"[^>]*>\s*<FestiveLights \/>/);
  assert.doesNotMatch(read('src/app/page.tsx'), /Festive/);
});

test('each page header that carries the lights opens with them', () => {
  // TopNav is position:fixed, every other one sticky: both already anchor the
  // absolute band, so no relative class is added to them.
  const headers = {
    'src/components/TopNav.tsx': /<nav className="brand-app-nav"[^>]*>\s*<FestiveLights \/>/,
    'src/app/blog/page.tsx': /<nav style=\{\{ position: "sticky"[^\n]*\}\}>\s*<FestiveLights \/>/,
    'src/app/blog/[slug]/page.tsx': /<nav style=\{\{ position: "sticky"[^\n]*\}\}>\s*<FestiveLights \/>/,
    'src/components/MarketClient.tsx': /<nav className="home-nav" style=\{\{ position: "sticky"[^\n]*\}\}>\s*<FestiveLights \/>/,
    'src/components/NewsClient.tsx': /<nav style=\{\{ position: "sticky"[^\n]*\}\}>\s*<FestiveLights \/>/,
    'src/app/learn/page.tsx': /\{\/\* Top Nav \*\/\}\s*<nav\s+style=\{\{\s*position: "sticky",[\s\S]*?\}\}\s*>\s*<FestiveLights \/>/,
    'src/app/learn/glossary/page.tsx': /\{\/\* Sticky Breadcrumb \*\/\}\s*<div\s+style=\{\{\s*position: "sticky",[\s\S]*?\}\}\s*>\s*<FestiveLights \/>/,
    'src/app/learn/[slug]/page.tsx': /\{\/\* Sticky Breadcrumb \*\/\}\s*<div\s+style=\{\{\s*position: "sticky",[\s\S]*?\}\}\s*>\s*<FestiveLights \/>/,
  };
  for (const [file, re] of Object.entries(headers)) {
    const src = read(file);
    assert.match(src, re, file);
    assert.equal(src.split('<FestiveLights />').length - 1, 1, `${file} renders the band once`);
  }
});

test('the fixed tax tools shell moves down by the strip only while it shows', () => {
  assert.match(read('src/components/TopNav.tsx'), /top: "var\(--festive-strip-h, 0px\)"/);
  assert.match(read('src/app/tax-tools/layout.tsx'), /top: "calc\(var\(--topnav-h\) \+ var\(--festive-strip-h, 0px\)\)"/);
  const css = read('src/app/globals.css');
  assert.match(css, /body\[data-christmas\]\s*\{[^}]*--festive-strip-h:\s*36px/);
  assert.match(css, /@media \(max-width:\s*639px\)\s*\{[^@]*body\[data-christmas\]\s*\{[^}]*--festive-strip-h:\s*32px/);
});

test('festive CSS gate', async (t) => {
  const css = read('src/app/globals.css');
  const hidden = (sel) => new RegExp(`${sel}\\s*\\{[^}]*display:\\s*none`);
  const shown = (sel, d) => new RegExp(`body\\[data-christmas\\]\\s+${sel}\\s*\\{[^}]*display:\\s*${d}`);

  await t.test('strip hidden by default, shown only under data-christmas', () => {
    assert.match(css, hidden('\\.festive-strip'));
    assert.match(css, shown('\\.festive-strip', 'flex'));
  });
  await t.test('lights hidden by default, shown only under data-christmas', () => {
    assert.match(css, hidden('\\.festive-lights'));
    assert.match(css, shown('\\.festive-lights', 'block'));
  });
  await t.test('lights never take clicks, sit at z-index 0, hang 30px under the header', () => {
    assert.match(css, /\.festive-lights\s*\{[^}]*position:\s*absolute;[^}]*top:\s*100%;[^}]*height:\s*30px;[^}]*z-index:\s*0;[^}]*pointer-events:\s*none/);
    assert.match(css, /url\('\/seasonal\/lights\.svg'\) repeat-x 0 0 \/ 600px 30px/);
  });
  await t.test('strip anchors its visually hidden long copy and is hidden in print', () => {
    assert.match(css, /body\[data-christmas\]\s+\.festive-strip\s*\{[^}]*position:\s*relative/);
    assert.match(css, /@media print\s*\{[^}]*\.festive-strip[^}]*\.festive-lights[^}]*display:\s*none/);
  });
  await t.test('short copy below 768px', () => {
    assert.match(css, /@media \(max-width:\s*767px\)\s*\{[^@]*\.festive-strip-short\s*\{\s*display:\s*inline/);
  });
  await t.test('long copy fits from 768px: 13px up to 959px', () => {
    assert.match(css, /@media \(min-width:\s*768px\) and \(max-width:\s*959px\)\s*\{[^@]*body\[data-christmas\]\s+\.festive-strip\s*\{[^}]*font-size:\s*13px/);
  });
  await t.test('SatoshisAndRands strip colours and body font', () => {
    // var(--bg) is #0D0D0D and var(--gold) is #F5A623.
    assert.match(css, /--bg:\s*#0D0D0D/);
    assert.match(css, /--gold:\s*#F5A623/);
    assert.match(css, /body\[data-christmas\]\s+\.festive-strip\s*\{[^}]*font-family:\s*var\(--font-nunito\)[^}]*background:\s*var\(--bg\);[^}]*color:\s*#f4efe6/);
    assert.match(css, /\.festive-strip-accent\s*\{[^}]*font-style:\s*italic;[^}]*color:\s*var\(--gold\)/);
  });
  await t.test('ships the lights asset', () => {
    assert.ok(read('public/seasonal/lights.svg').includes('<svg'));
  });
});
