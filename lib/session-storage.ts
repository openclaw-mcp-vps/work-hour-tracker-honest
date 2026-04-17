import type { WorkSession } from "@/types/session";

const STORAGE_KEY = "whth_sessions_v1";

export function loadSessions(): WorkSession[] {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as WorkSession[];
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed;
  } catch {
    return [];
  }
}

export function saveSessions(sessions: WorkSession[]) {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

export function addSession(session: WorkSession): WorkSession[] {
  const current = loadSessions();
  const next = [session, ...current].slice(0, 500);
  saveSessions(next);
  return next;
}
