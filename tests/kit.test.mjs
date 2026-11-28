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
