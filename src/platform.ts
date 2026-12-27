import type { GameSettings } from './types';

// Remember the last value for this page if browser storage becomes unavailable.
const memory = new Map<string, unknown>();
const failedWrites = new Set<string>();

function read(key: string): unknown {
  if (failedWrites.has(key)) return memory.get(key);
  try {
    const raw = window.localStorage.getItem(key);
    const value: unknown = raw === null ? undefined : JSON.parse(raw);
    memory.set(key, value);
    return value;
  } catch {
    return memory.get(key);
  }
}

function write(key: string, value: unknown): void {
  memory.set(key, value);
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    failedWrites.delete(key);
  } catch {
    // A denied/quota-limited write must take precedence over an older disk value.
    failedWrites.add(key);
  }
}

export async function loadSettings(): Promise<GameSettings> {
  const stored = read('lsa_settings');
  if (stored && typeof stored === 'object' &&
      'musicEnabled' in stored && typeof stored.musicEnabled === 'boolean' &&
      'sfxEnabled' in stored && typeof stored.sfxEnabled === 'boolean') {
    return { musicEnabled: stored.musicEnabled, sfxEnabled: stored.sfxEnabled };
  }
  return { musicEnabled: true, sfxEnabled: true };
}

export async function saveSettings(settings: GameSettings): Promise<void> {
  write('lsa_settings', { ...settings });
}

function validStars(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 3;
}

function bestStars(): number {
  const value = read('lsa_bestStars');
  return validStars(value) ? value : 0;
}

export async function loadBestStars(): Promise<number> {
  return bestStars();
}

export async function saveBestStars(stars: number): Promise<void> {
  if (validStars(stars) && stars > bestStars()) write('lsa_bestStars', stars);
}
