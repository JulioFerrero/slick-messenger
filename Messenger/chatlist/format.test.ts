import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initials, listTime, plainText, toPreview } from './format.ts';

const names: Record<string, string> = { U1: 'Ana' };
const userName = (id: string) => names[id];

test('plainText turns mentions, links and emoji into a plain line', () => {
  assert.equal(
    plainText('hi <@U1> see <https://example.com|the doc> in <#C1|general> :rocket:\nok', userName),
    'hi @Ana see the doc in #general 🚀 ok',
  );
  assert.equal(plainText('<!here> *bold* and _it_ &amp; `code`', userName), '@here bold and it & code');
  assert.equal(plainText('<https://vercel.app>', userName), 'vercel.app');
});

test('toPreview skips thread replies but keeps broadcasts', () => {
  assert.equal(toPreview({ ts: '2', thread_ts: '1', text: 'reply' }, userName), undefined);
  assert.equal(
    toPreview({ ts: '2', thread_ts: '1', text: 'also', subtype: 'thread_broadcast' }, userName)?.text,
    'also',
  );
});

test('toPreview describes files and attachments without text', () => {
  assert.equal(
    toPreview({ ts: '1', text: '', files: [{ name: 'a.png', mimetype: 'image/png' }] }, userName)?.text,
    '🖼 a.png',
  );
  assert.equal(toPreview({ ts: '1', attachments: [{ fallback: 'Issue moved' }] }, userName)?.text, 'Issue moved');
  assert.equal(toPreview({ ts: '1', text: 'x', bot_profile: { name: 'Jira' } }, userName)?.botName, 'Jira');
});

test('listTime shows a clock time today and a date long ago', () => {
  const now = new Date(2026, 11, 18, 12, 0);
  const today = String(new Date(2026, 11, 18, 9, 5).getTime() / 1000);
  assert.match(listTime(today, now, 'es-ES'), /09:05/);
  const old = String(new Date(2026, 10, 2, 9, 5).getTime() / 1000);
  assert.match(listTime(old, now, 'es-ES'), /02\/11\/26/);
});

test('initials takes the first letters of two words', () => {
  assert.equal(initials('websites'), 'W');
  assert.equal(initials('frontend-alerts'), 'FA');
  assert.equal(initials('Aarón López'), 'AL');
});
