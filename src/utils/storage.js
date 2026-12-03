// ─── LocalStorage key ─────────────────────────────────────────────────────────
// All data lives in the browser's localStorage under this key.
// Open DevTools → Application → Local Storage → http://localhost:5174
// to inspect or clear the data at any time.
const LS_KEY = 'country_master_data';

// ─── Seed data (loaded only on first visit) ───────────────────────────────────
const SEED = [
  { id: 1, code: 'DE',  name: 'Germany',       active: true,  createdDate: '11/14/2026', modifiedDate: '11/24/2026' },
  { id: 2, code: 'NEP', name: 'Nepal',          active: true,  createdDate: '11/18/2026', modifiedDate: '-'          },
  { id: 3, code: 'UK',  name: 'United Kingdom', active: true,  createdDate: '10/28/2026', modifiedDate: '-'          },
  { id: 4, code: 'CAN', name: 'Canada',         active: true,  createdDate: '10/28/2026', modifiedDate: '10/28/2026' },
  { id: 5, code: 'AUS', name: 'Australia',      active: true,  createdDate: '10/28/2026', modifiedDate: '10/28/2026' },
  { id: 6, code: 'IN',  name: 'India',          active: true,  createdDate: '10/26/2026', modifiedDate: '10/28/2026' },
];

export function loadData() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  localStorage.setItem(LS_KEY, JSON.stringify(SEED));
  return SEED;
}

export function saveData(data) {
  localStorage.setItem(LS_KEY, JSON.stringify(data));
}

export function nextId(data) {
  return data.length ? Math.max(...data.map(r => r.id)) + 1 : 1;
}

const STATE_STORAGE_KEY = "states";

export function loadStates() {

  const stored = localStorage.getItem(STATE_STORAGE_KEY);

  return stored ? JSON.parse(stored) : [];

}

export function saveStates(data) {

  localStorage.setItem(
    STATE_STORAGE_KEY,
    JSON.stringify(data)
  );

}

export function todayStr() {
  const d  = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const yy = d.getFullYear();
  return `${mm}/${dd}/${yy}`;
}
