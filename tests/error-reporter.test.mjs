import test from 'node:test';
import assert from 'node:assert/strict';
import { createErrorReporter, MAX_MAILS_PER_HOUR } from '../src/lib/error-reporter.ts';

const HOUR = 3_600_000;
function setup(over = {}) {
  const mails = [];
  let t = 100 * HOUR;
  const r = createErrorReporter({ site: 'example.test', now: () => t, send: async (m) => { mails.push(m); }, ...over });
  return { r, mails, tick: (ms) => { t += ms; }, flush: () => new Promise((res) => setImmediate(res)) };
}

test('an error is mailed once an hour, then again the next hour', async () => {
  const s = setup();
  for (let i = 0; i < 4; i++) s.r.report([`thread ${i} failed:`, new Error('timeout after 30 s')]);
  await s.flush();
  assert.equal(s.mails.length, 1);
  assert.match(s.mails[0].text, /timeout after 30 s/);
  s.tick(HOUR);
  s.r.report([new Error('timeout after 31 s')]);
  await s.flush();
  assert.equal(s.mails.length, 2);
  assert.notEqual(s.mails[0].key, s.mails[1].key);
});

test('two instances give the same error the same key, so the mail service drops the second', async () => {
  const a = setup(), b = setup();
  a.r.report([new Error('db down')], 'GET /x');
  b.r.report(['wrapped:', new Error('db down')]);
  await a.flush();
  assert.equal(a.mails[0].key, b.mails[0].key);
  assert.ok(a.mails[0].key.length <= 256);
});

test('a flood of different errors stops at the cap', async () => {
  const s = setup();
  for (const c of 'abcdefghijkl') s.r.report([`failure ${c}`]);
  await s.flush();
  assert.equal(s.mails.length, MAX_MAILS_PER_HOUR);
});

test('personal details, logins and keys never reach the mail', async () => {
  const s = setup();
  const hidden = ['someone@example.co.za', '072 555 0199', '+27725550199', 'postgresql://u:hunter2@db.host/x', 'sk-ant-abc123def456', 're_AbCdEf123456', 'tok3nvalue', 'q=secretname', 'm'.repeat(40)];
  const err = new Error(`bad ${hidden.slice(0, 6).join(' ')} Bearer tok3nvalue https://a.test/p?q=secretname ${hidden[8]}`);
  s.r.report(['ctx', { message: 'private customer text' }, err], 'POST /api/x?email=someone@example.co.za');
  await s.flush();
  const all = JSON.stringify(s.mails[0]);
  for (const h of [...hidden, 'hunter2', 'private customer text']) assert.ok(!all.includes(h), h);
  assert.match(all, /POST \/api\/x/);
});

test('code locations stay readable, but a message that looks like one does not slip through', async () => {
  const s = setup();
  const err = new Error('first line\n    at someone@example.co.za');
  err.stack = `Error: ${err.message}\n    at run (/var/task/node_modules/pg@8.1.0/lib/a-very-long-file-name-for-a-module.js:1:2)`;
  s.r.report([err]);
  await s.flush();
  assert.match(s.mails[0].text, /pg@8\.1\.0\/lib\/a-very-long-file-name-for-a-module\.js:1:2/);
  assert.ok(!s.mails[0].text.includes('someone@example.co.za'));
});

test('a database error never quotes the values it was saving', async () => {
  const s = setup();
  const message = 'Invalid `prisma.socialEvent.create()` invocation:\n\n{\n  data: {\n    inboundText: "my }name is Sam",\n    +   id: String\n  }\n}\n\nArgument `id` is missing.';
  s.r.report(['save failed:', message]);
  s.r.report([new Error(message.slice(0, 95))]);
  await s.flush();
  assert.equal(s.mails.length, 2);
  assert.ok(!JSON.stringify(s.mails).includes('Sam'));
  assert.match(s.mails[0].text, /socialEvent\.create[\s\S]*Argument `id` is missing/);
});

test('console.error still logs the same arguments, and a failing mail stays silent', async () => {
  const logged = [];
  const target = { error: (...a) => { logged.push(a); } };
  let tries = 0;
  const s = setup({ send: async () => { tries++; throw new Error('mail down'); }, keepAlive: () => { throw new Error('outside a request'); } });
  s.r.watch(target);
  const e = new Error('boom');
  target.error('ctx', e);
  await s.flush();
  assert.deepEqual(logged, [['ctx', e]]);
  assert.equal(tries, 1);
});

test('odd values never throw', async () => {
  const s = setup();
  const nasty = new Error('x');
  Object.defineProperty(nasty, 'message', { get() { throw new Error('getter'); } });
  for (const args of [[], [undefined], [null], [Symbol('s')], [nasty], [{ a: 1n }]]) assert.doesNotThrow(() => s.r.report(args));
});
