export type SessionCategory =
  | "focused"
  | "meeting"
  | "planning"
  | "support"
  | "busywork"
  | "distraction"
  | "break";

export type SessionSource = "timer" | "manual";

export interface WorkSession {
  id: string;
  category: SessionCategory;
  project: string;
  notes: string;
  startedAt: string;
  endedAt: string;
  durationMinutes: number;
  source: SessionSource;
  createdAt: string;
}

export interface CategorySummary {
  category: SessionCategory;
  minutes: number;
  percentage: number;
}

export interface ProductivitySummary {
  totalMinutes: number;
  productiveMinutes: number;
  distractionMinutes: number;
  productiveRatio: number;
  categoryBreakdown: CategorySummary[];
}
