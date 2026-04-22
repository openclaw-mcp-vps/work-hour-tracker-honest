import { addDays, eachDayOfInterval, endOfDay, format, isWithinInterval, startOfDay, subDays } from "date-fns";
import type { ProductivitySummary, SessionCategory, WorkSession } from "@/types/session";

export const categoryLabels: Record<SessionCategory, string> = {
  focused: "Deep Work",
  meeting: "Meetings",
  planning: "Planning",
  support: "Support",
  busywork: "Admin / Busywork",
  distraction: "Distraction",
  break: "Break"
};

export const productiveCategories: SessionCategory[] = ["focused", "planning", "support"];

export function categoryIsProductive(category: SessionCategory): boolean {
  return productiveCategories.includes(category);
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}m`;
  }

  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;

  if (remainder === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${remainder}m`;
}

export function summarizeSessions(sessions: WorkSession[]): ProductivitySummary {
  if (sessions.length === 0) {
    return {
      totalMinutes: 0,
      productiveMinutes: 0,
      distractionMinutes: 0,
      productiveRatio: 0,
      categoryBreakdown: []
    };
  }

  const totalMinutes = sessions.reduce((sum, session) => sum + session.durationMinutes, 0);
  const productiveMinutes = sessions
    .filter((session) => categoryIsProductive(session.category))
    .reduce((sum, session) => sum + session.durationMinutes, 0);

  const distractionMinutes = sessions
    .filter((session) => session.category === "distraction" || session.category === "busywork")
    .reduce((sum, session) => sum + session.durationMinutes, 0);

  const categoryMap = new Map<SessionCategory, number>();
  for (const session of sessions) {
    categoryMap.set(session.category, (categoryMap.get(session.category) ?? 0) + session.durationMinutes);
  }

  const categoryBreakdown = Array.from(categoryMap.entries())
    .map(([category, minutes]) => ({
      category,
      minutes,
      percentage: Math.round((minutes / totalMinutes) * 100)
    }))
    .sort((a, b) => b.minutes - a.minutes);

  return {
    totalMinutes,
    productiveMinutes,
    distractionMinutes,
    productiveRatio: Number(((productiveMinutes / totalMinutes) * 100).toFixed(1)),
    categoryBreakdown
  };
}

export function sessionsInRange(
  sessions: WorkSession[],
  startDate: Date,
  endDate: Date
): WorkSession[] {
  const interval = { start: startOfDay(startDate), end: endOfDay(endDate) };

  return sessions.filter((session) =>
    isWithinInterval(new Date(session.startedAt), interval)
  );
}

export function buildDailyProductiveSeries(sessions: WorkSession[], days = 7): Array<{
  day: string;
  productiveMinutes: number;
  totalMinutes: number;
}> {
  const end = startOfDay(new Date());
  const start = subDays(end, days - 1);
  const allDays = eachDayOfInterval({ start, end });

  return allDays.map((day) => {
    const daySessions = sessionsInRange(sessions, day, day);
    const productiveMinutes = daySessions
      .filter((session) => categoryIsProductive(session.category))
      .reduce((sum, session) => sum + session.durationMinutes, 0);
    const totalMinutes = daySessions.reduce((sum, session) => sum + session.durationMinutes, 0);

    return {
      day: format(day, "EEE"),
      productiveMinutes,
      totalMinutes
    };
  });
}

export function buildCurrentWeekComparison(sessions: WorkSession[]): {
  thisWeek: ProductivitySummary;
  lastWeek: ProductivitySummary;
} {
  const today = startOfDay(new Date());
  const thisWeekStart = subDays(today, 6);
  const lastWeekStart = subDays(thisWeekStart, 7);
  const lastWeekEnd = subDays(thisWeekStart, 1);

  const thisWeek = summarizeSessions(sessionsInRange(sessions, thisWeekStart, today));
  const lastWeek = summarizeSessions(sessionsInRange(sessions, lastWeekStart, lastWeekEnd));

  return { thisWeek, lastWeek };
}

export function createSessionId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function nowMinusMinutes(minutes: number): Date {
  return addDays(new Date(), 0 - minutes / (24 * 60));
}
