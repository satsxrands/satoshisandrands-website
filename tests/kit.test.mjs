import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSignup, stripDashes } from '../src/lib/signup.ts';
import { preorderUrl } from '../src/lib/kit.ts';

const ok = { email: '  Someone@Example.co.za ', consent: true, source: 'kit-page', website: '' };

test('valid sign-up is normalised', () => {
  const r = validateSignup(ok);
  assert.equal(r.ok, true);
  assert.equal(r.email, 'someone@example.co.za');
  assert.equal(r.bot, false);
});
test('consent must be literally true', () => {
  for (const consent of [false, 'true', 1, undefined]) assert.equal(validateSignup({ ...ok, consent }).ok, false);
});
test('bad emails are refused', () => {
  for (const email of ['', 'no-at-sign', 'a@b', 'two@@x.com', 'sp ace@x.com', 42, 'x'.repeat(250) + '@x.com']) {
    assert.equal(validateSignup({ ...ok, email }).ok, false, String(email));
  }
});
test('non-object bodies are refused', () => {
  for (const body of [null, undefined, 'email', 3]) assert.equal(validateSignup(body).ok, false);
});
test('honeypot marks a bot without failing the request', () => {
  const r = validateSignup({ ...ok, website: 'http://spam' });
  assert.equal(r.ok, true);
  assert.equal(r.bot, true);
});
test('unknown source falls back to kit-page', () => {
  assert.equal(validateSignup({ ...ok, source: '<script>' }).source, 'kit-page');
  assert.equal(validateSignup({ ...ok, source: 'cgt-result' }).source, 'cgt-result');
});
test('dashes are stripped from outgoing copy', () => {
  assert.equal(stripDashes('Kit — ready – soon'), 'Kit, ready, soon');
  assert.ok(!/[–—]/.test(stripDashes('a—b')));
});
test('pre-order link only accepts https Paystack hosts', () => {
  assert.equal(preorderUrl('https://paystack.com/pay/satsxrands-kit'), 'https://paystack.com/pay/satsxrands-kit');
  assert.equal(preorderUrl('https://paystack.shop/pay/x'), 'https://paystack.shop/pay/x');
  for (const bad of [undefined, '', 'http://paystack.com/pay/x', 'https://paystack.com.evil.io/pay', 'https://evil.io/?paystack.com', 'javascript:alert(1)', 'not a url']) {
    assert.equal(preorderUrl(bad), null, String(bad));
  }
});

import { sealToken, openToken, TOKEN_TTL_MS } from '../src/lib/confirmToken.ts';
const SECRET = 'x'.repeat(40);
test('confirm token round-trips and hides the email', () => {
  const t = sealToken('someone@example.co.za', 1000, SECRET);
  assert.ok(!t.includes('someone') && !Buffer.from(t, 'base64url').toString('latin1').includes('someone'));
  assert.equal(openToken(t, 1000 + TOKEN_TTL_MS - 1, SECRET), 'someone@example.co.za');
});
test('confirm token expires', () => {
  const t = sealToken('a@example.co.za', 0, SECRET);
  assert.equal(openToken(t, TOKEN_TTL_MS + 1, SECRET), null);
});
test('tampered, foreign-key or junk tokens are refused', () => {
  const t = sealToken('a@example.co.za', 0, SECRET);
  const raw = Buffer.from(t, 'base64url'); raw[raw.length - 1] ^= 1;
  assert.equal(openToken(raw.toString('base64url'), 1, SECRET), null);
  assert.equal(openToken(t, 1, 'y'.repeat(40)), null);
  for (const junk of [undefined, null, 42, '', 'short', 'A'.repeat(5000)]) assert.equal(openToken(junk, 1, SECRET), null);
});
test('a short signing secret is rejected loudly when sealing', () => {
  assert.throws(() => sealToken('a@example.co.za', 0, 'short'));
});

import { confirmationEmail, EMAIL_LOGO_PATH } from '../src/lib/kitEmail.ts';
const LINK = 'https://satoshisandrands.com/crypto-tax-kit/confirm#t=abc_DEF-123';
const mail = confirmationEmail(LINK, 'https://satoshisandrands.com');
test('confirmation email is branded: white body, orange header bar, absolute logo URL with alt text', () => {
  assert.ok(mail.html.includes('<body style="margin:0;padding:0;background:#FFFFFF">'));
  assert.ok(mail.html.includes('<td style="background:#F5A623;padding:14px 20px">'));
  assert.ok(!mail.html.includes('#0D0D0D'));
  assert.ok(mail.html.includes(`src="https://satoshisandrands.com${EMAIL_LOGO_PATH}"`));
  assert.ok(/<img [^>]*alt="Satoshis &amp; Rands"/.test(mail.html));
});
test('confirmation email carries no other product palette', () => {
  for (const foreign of ['#872c26', '#f9faf8', '#002045', '#f8bc4b', '#f4f6f8', '#2e6b52', '#0d100e', '#7c3aed', '#0a0a0b']) {
    assert.ok(!mail.html.toLowerCase().includes(foreign), foreign);
  }
});
test('confirmation email: link in button and fallback, ASCII-only HTML, no dashes', () => {
  assert.equal(mail.html.split(`href="${LINK}"`).length - 1, 2);
  assert.ok(mail.text.includes(LINK));
  assert.deepEqual([...mail.html].filter(c => c.charCodeAt(0) > 127), []);
  for (const s of [mail.html, mail.text, mail.subject]) assert.ok(!/[–—]|&mdash;|&ndash;/.test(s));
});
test('a hostile link cannot break out of the href', () => {
  const m = confirmationEmail('https://x/#t="><script>alert(1)</script>', 'https://satoshisandrands.com');
  assert.ok(!m.html.includes('<script>'));
});
