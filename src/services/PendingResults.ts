import { buildings, type Result } from './ApiService';

type Entry = { owner: number; result: Result };
const prefix = 'lsa_pending_v1:';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
function decode(key: string, value: string | null): Entry | undefined {
  if (!value || value.length > 1024) return;
  try {
    const entry = JSON.parse(value);
    const r = entry?.result;
    if (!Number.isSafeInteger(entry?.owner) || entry.owner <= 0 || entry.owner > 4294967295 || !r ||
        typeof r.run_id !== 'string' || !uuid.test(r.run_id) || key !== prefix + r.run_id ||
        typeof r.building_id !== 'string' || !Object.prototype.hasOwnProperty.call(buildings, r.building_id)) return;
    const def = buildings[r.building_id as keyof typeof buildings];
    if (!Number.isInteger(r.mistakes) || r.mistakes < 0 || r.mistakes > 4294967295 ||
        r.total_units !== def.total || r.completed_units !== def.total || r.unit_type !== def.unit) return;
    const stars = r.building_id === 'bus_station' || r.mistakes <= 1 ? 3 : r.mistakes <= 4 ? 2 : 1;
    if (r.stars !== stars || Object.keys(r).length !== 7 || Object.keys(entry).length !== 2) return;
    return entry;
  } catch { return; }
}

export class PendingResults {
  private entries = new Map<string, Entry>();

  constructor(onChange: () => void) {
    try {
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith(prefix)) continue;
        const entry = decode(key, localStorage.getItem(key));
        if (entry) this.entries.set(entry.result.run_id, entry);
      }
    } catch { /* The page can still hold new results in memory. */ }
    window.addEventListener('storage', event => {
      if (!event.key?.startsWith(prefix)) return;
      const entry = decode(event.key, event.newValue);
      if (entry) this.entries.set(entry.result.run_id, entry);
      else if (event.newValue === null) this.entries.delete(event.key.slice(prefix.length));
      onChange();
    });
  }
  forOwner(owner?: number) {
    return [...this.entries.values()].filter(e => e.owner === owner).map(e => e.result.run_id);
  }
  get(id: string) { return this.entries.get(id); }
  put(owner: number, result: Result) {
    const entry = {owner, result};
    this.entries.set(result.run_id, entry);
    // Independent keys keep simultaneous completions in different tabs from overwriting each other.
    try { localStorage.setItem(prefix + result.run_id, JSON.stringify(entry)); }
    catch { /* A full or disabled store falls back to this page. */ }
  }
  acknowledge(id: string) {
    this.entries.delete(id);
    try { localStorage.removeItem(prefix + id); }
    catch { /* A later retry is safe because MariaDB enforces a unique run ID. */ }
  }
}
