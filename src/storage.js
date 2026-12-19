export const GROUPS = 'Notes';

// Read the original format. Refuse to overwrite data we cannot interpret.
export function readList(key, storage = window.localStorage) {
  const raw = storage.getItem(key);
  if (raw === null) return [];
  const rows = JSON.parse(raw);
  const fields = key === GROUPS ? ['id', 'name', 'initials', 'color'] : ['text', 'date', 'time'];
  if (!Array.isArray(rows) || rows.some(row => fields.some(field => typeof row?.[field] !== 'string'))) {
    throw new Error('Unexpected saved data');
  }
  return rows;
}

export function appendItem(key, item, storage = window.localStorage) {
  const rows = readList(key, storage);
  rows.push(item);
  storage.setItem(key, JSON.stringify(rows));
  return rows;
}
