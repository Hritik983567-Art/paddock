'use client';

export type SavedItemType = 'news' | 'circuit' | 'corner' | 'driver' | 'constructor' | 'analytics' | 'comparison';

export interface SavedContentItem {
  id: string;
  type: SavedItemType;
  title: string;
  subtitle?: string;
  href: string;
  image?: string;
  savedAt: string;
}

export interface ActivityEntry {
  id: string;
  category: string;
  title: string;
  href: string;
  timestamp: string;
}

export interface UserInterests {
  favouriteDriver?: string;
  followedDrivers: string[];
  favouriteTeam?: string;
  favouriteCircuit?: string;
}

const SAVED_KEY = 'paddock_saved_items_v1';
const ACTIVITY_KEY = 'paddock_recent_activity_v1';
const INTERESTS_KEY = 'paddock_user_interests_v1';

const EVENT_NAME = 'paddock_store_updated';

function emitUpdate() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(EVENT_NAME));
  }
}

export function getSavedItems(): SavedContentItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isItemSaved(id: string): boolean {
  return getSavedItems().some((i) => i.id === id);
}

export function toggleSavedItem(item: Omit<SavedContentItem, 'savedAt'>): boolean {
  if (typeof window === 'undefined') return false;
  const current = getSavedItems();
  const exists = current.some((i) => i.id === item.id);
  const next = exists
    ? current.filter((i) => i.id !== item.id)
    : [{ ...item, savedAt: new Date().toISOString() }, ...current].slice(0, 100);
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  } catch {
    // ignore quota errors
  }
  emitUpdate();
  return !exists;
}

export function removeSavedItem(id: string): void {
  if (typeof window === 'undefined') return;
  const next = getSavedItems().filter((i) => i.id !== id);
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  emitUpdate();
}

export function getRecentActivity(): ActivityEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(ACTIVITY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function recordActivity(category: string, title: string, href: string): void {
  if (typeof window === 'undefined') return;
  const current = getRecentActivity();
  const entry: ActivityEntry = {
    id: `${category}-${title}-${Date.now()}`,
    category,
    title,
    href,
    timestamp: new Date().toISOString(),
  };
  const deduped = current.filter((e) => !(e.category === category && e.title === title));
  const next = [entry, ...deduped].slice(0, 20);
  try {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  emitUpdate();
}

export function clearRecentActivity(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(ACTIVITY_KEY);
  } catch {
    // ignore
  }
  emitUpdate();
}

export function getUserInterests(): UserInterests {
  if (typeof window === 'undefined') return { followedDrivers: [] };
  try {
    const raw = localStorage.getItem(INTERESTS_KEY);
    if (!raw) return { followedDrivers: [] };
    const parsed = JSON.parse(raw);
    return {
      favouriteDriver: parsed?.favouriteDriver || undefined,
      followedDrivers: Array.isArray(parsed?.followedDrivers) ? parsed.followedDrivers : [],
      favouriteTeam: parsed?.favouriteTeam || undefined,
      favouriteCircuit: parsed?.favouriteCircuit || undefined,
    };
  } catch {
    return { followedDrivers: [] };
  }
}

export function updateUserInterests(patch: Partial<UserInterests>): UserInterests {
  const current = getUserInterests();
  const next: UserInterests = {
    favouriteDriver: patch.favouriteDriver !== undefined ? patch.favouriteDriver : current.favouriteDriver,
    followedDrivers: patch.followedDrivers !== undefined ? patch.followedDrivers : current.followedDrivers,
    favouriteTeam: patch.favouriteTeam !== undefined ? patch.favouriteTeam : current.favouriteTeam,
    favouriteCircuit: patch.favouriteCircuit !== undefined ? patch.favouriteCircuit : current.favouriteCircuit,
  };
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(INTERESTS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    emitUpdate();
  }
  return next;
}

export function subscribePaddockStore(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}

export function formatRelativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  if (Number.isNaN(diffMs) || diffMs < 0) return 'JUST NOW';
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'JUST NOW';
  if (mins < 60) return `${mins}M AGO`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}H AGO`;
  const days = Math.floor(hrs / 24);
  return `${days}D AGO`;
}

export interface StoredUserPick {
  season: string;
  round: string;
  p1: string;
  p2: string;
  p3: string;
  savedAt?: string;
}

export function getAllUserPicks(): StoredUserPick[] {
  if (typeof window === 'undefined') return [];
  const results: StoredUserPick[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith('paddock_user_pick_')) continue;
      const parts = k.replace('paddock_user_pick_', '').split('_');
      if (parts.length < 2) continue;
      const raw = localStorage.getItem(k);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (parsed?.p1 || parsed?.p2 || parsed?.p3) {
        results.push({
          season: parts[0],
          round: parts[1],
          p1: parsed.p1 || '—',
          p2: parsed.p2 || '—',
          p3: parsed.p3 || '—',
          savedAt: parsed.savedAt,
        });
      }
    }
  } catch {
    // ignore storage errors
  }
  return results.sort((a, b) => Number(b.season) - Number(a.season) || Number(b.round) - Number(a.round));
}

