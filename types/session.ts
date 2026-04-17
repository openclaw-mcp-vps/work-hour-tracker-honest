export type SessionCategory =
  | "focused-work"
  | "meeting"
  | "busywork"
  | "distraction"
  | "break";

export interface WorkSession {
  id: string;
  startedAt: string;
  endedAt: string;
  durationMinutes: number;
  focusedMinutes: number;
  distractedMinutes: number;
  category: SessionCategory;
  project: string;
  notes: string;
}

export interface TimerDraft {
  category: SessionCategory;
  project: string;
  notes: string;
}

export interface ProductivitySummary {
  totalMinutes: number;
  focusedMinutes: number;
  distractionMinutes: number;
  meetingMinutes: number;
  busyworkMinutes: number;
  breakMinutes: number;
  productiveRatio: number;
}
