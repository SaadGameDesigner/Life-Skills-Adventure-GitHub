import { PendingResults } from './PendingResults';
import {api, buildings, type Attempt, type Building, type Profile, type Progress, type Result} from './ApiService';
import type {CompletionData} from '../types';

function uuid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = Array.from(bytes, x => x.toString(16).padStart(2,'0')).join('');
  return [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-');
}
class PlayerState extends EventTarget {
  profile: Profile | null = null;
  rows: Progress[] = [];
  known = true;
  refreshFailed = false;
  private generation = 0;
  private revision = 0;
  private guestRows = new Map<Building,Progress>();
  private guestHistory: Attempt[] = [];
  private confirmed = new Map<number,Progress[]>();
  private pending = new PendingResults(() => this.changed());
  private sending = new Map<string,Promise<void>>();
  private announced = new Set<string>();
  private run?: {id:string; building:Building; owner:number | null; guestSaved:boolean};
  get nickname() { return this.profile?.nickname ?? 'Guest'; }
  get pendingIds() { return this.pending.forOwner(this.profile?.player_id); }
  private changed() { this.dispatchEvent(new Event('change')); }

  activate(profile: Profile | null) {
    this.generation++;
    this.profile = profile;
    this.run = undefined;
    this.rows = profile ? this.confirmed.get(profile.player_id) ?? [] : [...this.guestRows.values()];
    this.known = !profile || this.confirmed.has(profile.player_id);
    this.refreshFailed = false;
    this.changed();
  }
  async refresh() {
    const profile = this.profile;
    if (!profile) return;
    const version = this.generation, revision = ++this.revision;
    try {
      const rows = await api.progress(profile.player_id);
      if (version !== this.generation || revision !== this.revision) return;
      this.rows = rows;
      this.confirmed.set(profile.player_id,rows);
      this.known = true;
      this.refreshFailed = false;
    } catch {
      if (version !== this.generation || revision !== this.revision) return;
      this.refreshFailed = true;
    }
    this.changed();
  }
  history() { return this.profile ? api.history(this.profile.player_id) : Promise.resolve(this.guestHistory.slice(0,20)); }
  begin(building: Building) {
    this.run = {id:uuid(), building, owner:this.profile?.player_id ?? null, guestSaved:false};
  }
  complete(data:CompletionData) {
    const run = this.run;
    if (!run || run.owner !== (this.profile?.player_id ?? null)) return;
    const def = buildings[run.building];
    const completed = data.level === 'house' ? data.tasksCompleted : data.totalUnitsCollected;
    if ((data.level ?? 'grocery') !== def.level || completed !== def.total) return;
    const result: Result = {run_id:run.id, building_id:run.building, stars:data.stars, mistakes:data.mistakes,
      completed_units:completed, total_units:def.total, unit_type:def.unit};
    if (run.owner !== null) {
      this.pending.put(run.owner, result);
    } else if (!run.guestSaved) {
      run.guestSaved = true;
      const latest = new Date().toISOString();
      const old = this.guestRows.get(run.building);
      this.guestRows.set(run.building,{building_id:run.building, best:Math.max(old?.best ?? 0,result.stars),
        attempts:(old?.attempts ?? 0)+1,latest});
      this.guestHistory.unshift({...result,completed_at:latest});
      this.guestHistory.length = Math.min(this.guestHistory.length,20);
      this.rows = [...this.guestRows.values()];
      this.changed();
    }
    return run.id;
  }
  save(id:string): Promise<void> {
    const p = this.pending.get(id);
    if (!p || p.owner !== this.profile?.player_id) return Promise.resolve();
    const existing = this.sending.get(id);
    if (existing) return existing;
    const task = api.save(p.owner,p.result).then(async () => {
      this.pending.acknowledge(id);
      if (this.profile?.player_id === p.owner) await this.refresh();
    }).finally(()=>{this.sending.delete(id);this.changed();});
    this.sending.set(id,task);
    return task;
  }
  celebrateOnce() {
    if (this.rows.length !== 4) return false;
    const key = 'lsa_champion_' + (this.profile?.player_id ?? 'guest');
    if (this.announced.has(key)) return false;
    this.announced.add(key);
    if (this.profile) {
      try {
        if (sessionStorage.getItem(key)) return false;
        sessionStorage.setItem(key,'1');
      } catch { /* The in-memory flag still works. */ }
    }
    return true;
  }
}
export const player = new PlayerState();
