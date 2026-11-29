import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRSS, selectHeadlines } from '../src/lib/news-feed.ts';
const now = Date.parse('2026-10-03T12:00:00Z');
const headline = (id, category, date = '2026-10-02T12:00:00Z') => ({title:id,excerpt:'',url:`https://example.com/${id}`,source:'Test',pubDate:date,category});

test('local relevance uses the complete multiline RSS description and decodes entities', () => {
  const xml = `<rss><channel><item><title><![CDATA[Bank&#8217;s crypto &amp; custody]]></title><link>https://example.com/local?a=1&amp;b=2</link><description><![CDATA[<p>${'Background '.repeat(20)}\nAbsa in South Africa.</p>]]></description><pubDate>Fri, 02 Oct 2026 12:00:00 +0000</pubDate></item><item><title>Bitcoin ETFs in the US</title><link>https://example.com/global</link><description>US funds</description><pubDate>Fri, 02 Oct 2026 12:00:00 +0000</pubDate></item></channel></rss>`;
  const items = parseRSS(xml, {source:'Local',url:'https://example.com/feed',category:'Market',local:true});
  assert.equal(items[0].category, 'SA');
  assert.equal(items[0].title, 'Bank’s crypto & custody');
  assert.equal(items[0].url, 'https://example.com/local?a=1&b=2');
  assert.equal(items[1].category, 'Market');
  assert.throws(() => parseRSS('<html>blocked</html>', {source:'Local',url:'',category:'SA'}));
});

test('busy global feeds cannot crowd recent SA coverage out of the thirty headline limit', () => {
  const global = Array.from({length:60}, (_,i) => headline(`global${i}`, 'BTC'));
  const local = Array.from({length:8}, (_,i) => headline(`local${i}`, 'SA', '2026-09-25T12:00:00Z'));
  const items = selectHeadlines([...global,...local], now);
  assert.equal(items.length, 30);
  assert.equal(items.filter(item => item.category === 'SA').length, 8);
  assert.ok(items.every(item => item.sentiment === 'unavailable'));
});

test('discard stale, future, invalid and duplicate feed entries without losing current local news', () => {
  const local = headline('local','SA');
  const items = selectHeadlines([local, {...local,url:local.url+'?tracking=1#share'}, headline('old','SA','2026-07-05'),headline('future','SA','2026-10-04'),headline('invalid','SA','invalid'),{...local,url:'javascript:alert(1)'}], now);
  assert.deepEqual(items.map(item => item.url), [local.url]);
});


test('general local feeds admit crypto coverage but exclude ordinary business and cryptographic security stories', () => {
  const stories = ['South Africa gets new smart glasses', 'Eskom cuts solar fees', 'Absa changes its branches', 'Secure cryptographic card issuance', 'Absa launches digital-asset custody', 'Eskom offers electricity to bitcoin miners', 'Nedbank explores stablecoins'];
  const xml = `<rss><channel>${stories.map((title,i) => `<item><title>${title}</title><link>https://example.com/${i}</link><description>News</description><pubDate>Fri, 02 Oct 2026 12:00:00 +0000</pubDate></item>`).join('')}</channel></rss>`;
  const items = parseRSS(xml, {source:'Local', url:'https://example.com/feed', category:'Market', local:true, cryptoOnly:true});
  assert.deepEqual(items.map(item => item.title), stories.slice(4));
  assert.ok(items.every(item => item.category === 'SA'));
});

test('feed headlines and excerpts reach the page in house style: no dashes, no emoji', () => {
  const xml = `<rss><channel><item><title>Bitcoin &mdash; rally holds \u{1F680} as ETFs add 2&#8211;3%</title><link>https://example.com/a</link><description>Prices — up ✅ again–today</description><pubDate>Fri, 02 Oct 2026 12:00:00 +0000</pubDate></item></channel></rss>`;
  const [item] = parseRSS(xml, {source:'Test',url:'https://example.com/feed',category:'Market'});
  assert.equal(item.title, 'Bitcoin, rally holds as ETFs add 2 to 3%');
  assert.equal(item.excerpt, 'Prices, up again, today');
  assert.doesNotMatch(item.title + item.excerpt, /[–—\u{1F300}-\u{1FAFF}☀-➿]/u);
});
