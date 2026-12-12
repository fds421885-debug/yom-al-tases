import type { ChallengeTrackId } from '../data/heritageData';

export interface ChallengePayload {
  id: string;
  trackId: ChallengeTrackId;
  creatorName: string;
  creatorScore: number;
  total: number;
  createdAt: string;
}

export interface SavedChallengeEntry extends ChallengePayload {
  friendName?: string;
  friendScore?: number;
}

const HISTORY_KEY = 'saudi_founding_challenges_v1';

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64: string): string {
  let padded = b64.replace(/-/g, '+').replace(/_/g, '/');
  while (padded.length % 4 !== 0) {
    padded += '=';
  }
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeChallengePayload(payload: ChallengePayload): string {
  const compact = {
    i: payload.id,
    t: payload.trackId,
    n: payload.creatorName,
    s: payload.creatorScore,
    q: payload.total,
    d: payload.createdAt,
  };
  return toBase64Url(JSON.stringify(compact));
}

export function decodeChallengePayload(token: string | null): ChallengePayload | null {
  if (!token) return null;
  try {
    const parsed = JSON.parse(fromBase64Url(token));
    if (!parsed || typeof parsed !== 'object') return null;
    const validTracks: ChallengeTrackId[] = ['diriyah', 'attire-crafts', 'regions'];
    if (!validTracks.includes(parsed.t)) return null;
    return {
      id: String(parsed.i || 'ch-1727'),
      trackId: parsed.t as ChallengeTrackId,
      creatorName: String(parsed.n || 'صديقك'),
      creatorScore: Number(parsed.s ?? 0),
      total: Number(parsed.q || 5),
      createdAt: String(parsed.d || ''),
    };
  } catch {
    return null;
  }
}

export function generateChallengeId(): string {
  return `YOM-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
}

export function loadSavedChallenges(): SavedChallengeEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveChallengeEntry(entry: SavedChallengeEntry) {
  try {
    const existing = loadSavedChallenges().filter((e) => e.id !== entry.id);
    const updated = [entry, ...existing].slice(0, 8);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage limits
  }
}

export function getChallengeRankTitle(score: number, total: number): string {
  const ratio = total > 0 ? score / total : 0;
  if (ratio >= 0.9) return 'وسام فارس التراث السعودي';
  if (ratio >= 0.7) return 'وسام حافظ المسيرة';
  if (ratio >= 0.4) return 'وسام مستكشف التأسيس';
  return 'بداية واعدة في رحلة المعرفة';
}
