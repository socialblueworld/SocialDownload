import { MediaItem, HistoryRecord, AdminStats, AdminSettings } from '../types';

const HISTORY_KEY = 'media_downloader_history_v2';

export async function extractMediaUrl(url: string): Promise<MediaItem> {
  const response = await fetch('/api/extract', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url }),
  });

  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.error || 'Failed to fetch media details. Please check the URL.');
  }

  return data.data;
}

export async function resolveInstagram(url: string) {
  const response = await fetch('/api/resolve', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url }),
  });

  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.error || 'Sorry, this content is unavailable or cannot be accessed.');
  }

  return data;
}

export async function fetchProfileDp(username: string) {
  const response = await fetch('/api/dp', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username }),
  });

  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.error || 'Profile picture is unavailable.');
  }

  return data;
}

export async function fetchStories(username: string) {
  const response = await fetch('/api/stories', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username }),
  });

  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.error || 'Public story data is currently unavailable.');
  }

  return data;
}

export async function fetchHighlights(username: string) {
  const response = await fetch('/api/highlights', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username }),
  });

  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.error || 'This public Highlight cannot currently be retrieved.');
  }

  return data;
}

// Admin APIs
export async function authenticateAdmin(password: string): Promise<boolean> {
  try {
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    return data.success === true;
  } catch {
    return false;
  }
}

export async function fetchAdminStats(): Promise<AdminStats> {
  const res = await fetch('/api/admin/stats');
  return res.json();
}

export async function fetchAdminSettings(): Promise<AdminSettings> {
  const res = await fetch('/api/admin/settings');
  return res.json();
}

export async function updateAdminSettings(settings: Partial<AdminSettings>): Promise<boolean> {
  const res = await fetch('/api/admin/settings', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings),
  });
  return res.ok;
}

export async function runAiTool(action: string, text: string, platform?: string): Promise<string> {
  const response = await fetch('/api/ai-tools', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ action, text, platform }),
  });

  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.error || 'AI processing failed.');
  }

  return data.result || '';
}

// Local Storage History Helpers
export function getStoredHistory(): HistoryRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveHistoryRecord(item: HistoryRecord): void {
  try {
    const current = getStoredHistory();
    const filtered = current.filter((h) => h.downloadUrl !== item.downloadUrl);
    const updated = [item, ...filtered].slice(0, 50);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save download history:', err);
  }
}

export function clearStoredHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}

export function removeHistoryRecord(id: string): HistoryRecord[] {
  const current = getStoredHistory();
  const filtered = current.filter((h) => h.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
  return filtered;
}
