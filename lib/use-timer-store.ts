import { create } from "zustand";

interface TimerState {
  running: boolean;
  elapsedSeconds: number;
  distractionSeconds: number;
  startedAt: string | null;
  setRunning: (running: boolean) => void;
  tick: () => void;
  addDistraction: (seconds: number) => void;
  reset: () => void;
  setStartedAt: (iso: string | null) => void;
}

export const useTimerStore = create<TimerState>((set) => ({
  running: false,
  elapsedSeconds: 0,
  distractionSeconds: 0,
  startedAt: null,
  setRunning: (running) => set({ running }),
  tick: () => set((state) => ({ elapsedSeconds: state.elapsedSeconds + 1 })),
  addDistraction: (seconds) =>
    set((state) => ({ distractionSeconds: state.distractionSeconds + seconds })),
  reset: () =>
    set({
      running: false,
      elapsedSeconds: 0,
      distractionSeconds: 0,
      startedAt: null,
    }),
  setStartedAt: (iso) => set({ startedAt: iso }),
}));
