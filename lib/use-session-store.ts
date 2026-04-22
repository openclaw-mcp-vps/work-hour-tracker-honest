"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { createSessionId } from "@/lib/session-tracker";
import type { SessionCategory, WorkSession } from "@/types/session";

interface ActiveSession {
  startedAt: string;
  category: SessionCategory;
  project: string;
  notes: string;
}

interface SessionState {
  sessions: WorkSession[];
  activeSession: ActiveSession | null;
  startSession: (input: Omit<ActiveSession, "startedAt">) => void;
  stopSession: (input?: Partial<Pick<ActiveSession, "notes" | "project" | "category">>) => WorkSession | null;
  cancelSession: () => void;
  addManualSession: (session: WorkSession) => void;
  replaceAllSessions: (sessions: WorkSession[]) => void;
  deleteSession: (sessionId: string) => void;
}

function sortByStartDesc(sessions: WorkSession[]): WorkSession[] {
  return [...sessions].sort(
    (a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime()
  );
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set, get) => ({
      sessions: [],
      activeSession: null,
      startSession: (input) => {
        set({
          activeSession: {
            startedAt: new Date().toISOString(),
            category: input.category,
            project: input.project,
            notes: input.notes
          }
        });
      },
      stopSession: (input) => {
        const activeSession = get().activeSession;
        if (!activeSession) {
          return null;
        }

        const endedAt = new Date();
        const startedAt = new Date(activeSession.startedAt);
        const durationMinutes = Math.max(
          1,
          Math.round((endedAt.getTime() - startedAt.getTime()) / (1000 * 60))
        );

        const completed: WorkSession = {
          id: createSessionId(),
          category: input?.category ?? activeSession.category,
          project: input?.project ?? activeSession.project,
          notes: input?.notes ?? activeSession.notes,
          startedAt: startedAt.toISOString(),
          endedAt: endedAt.toISOString(),
          durationMinutes,
          source: "timer",
          createdAt: new Date().toISOString()
        };

        set((state) => ({
          sessions: sortByStartDesc([...state.sessions, completed]),
          activeSession: null
        }));

        return completed;
      },
      cancelSession: () => set({ activeSession: null }),
      addManualSession: (session) =>
        set((state) => ({
          sessions: sortByStartDesc([...state.sessions, session])
        })),
      replaceAllSessions: (sessions) =>
        set({
          sessions: sortByStartDesc(sessions)
        }),
      deleteSession: (sessionId) =>
        set((state) => ({
          sessions: state.sessions.filter((session) => session.id !== sessionId)
        }))
    }),
    {
      name: "work-hour-tracker-honest-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        sessions: state.sessions,
        activeSession: state.activeSession
      })
    }
  )
);
