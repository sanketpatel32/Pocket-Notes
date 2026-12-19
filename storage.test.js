import test from 'node:test';
import assert from 'node:assert/strict';
import { appendItem, readList, GROUPS } from './src/storage.js';

const note = { text: 'Line one\nLine two', date: '19 Dec 2026', time: '10:15 AM' };
const group = { id: 'one', name: 'Work', initials: 'WO', color: '#0047FF' };

function fixture() {
  const rows = new Map();
  return { getItem: key => rows.get(key) ?? null, setItem: (key, value) => rows.set(key, value) };
}

test('reads existing keys and keeps groups separate', () => {
  const store = fixture();
  store.setItem('Notes', JSON.stringify([group]));
  assert.deepEqual(readList(GROUPS, store), [group]);
  appendItem(group.id, note, store);
  assert.deepEqual(readList('one', store), [note]);
  assert.deepEqual(readList('two', store), []);
});

test('appends to the latest persisted list', () => {
  const store = fixture();
  appendItem('one', note, store);
  const next = { ...note, text: 'another' };
  assert.deepEqual(appendItem('one', next, store), [note, next]);
});

test('unreadable or malformed lists are never replaced', () => {
  const store = fixture();
  for (const value of ['{', 'null', '{}', '[null]', '[{"text":123}]']) {
    for (const key of [GROUPS, 'one']) {
      store.setItem(key, value);
      assert.throws(() => appendItem(key, key === GROUPS ? group : note, store));
      assert.equal(store.getItem(key), value);
    }
  }
});

test('a failed write leaves the previous notes intact and reports failure', () => {
  const store = fixture();
  appendItem('one', note, store);
  store.setItem = () => { throw new Error('quota'); };
  assert.throws(() => appendItem('one', note, store), /quota/);
  assert.deepEqual(readList('one', store), [note]);
});
