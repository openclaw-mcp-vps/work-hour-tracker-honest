import { differenceInMinutes, format, parseISO, startOfDay, subDays } from "date-fns";

import type { ProductivitySummary, WorkSession } from "@/types/session";

export function getSummary(sessions: WorkSession[]): ProductivitySummary {
  const summary: ProductivitySummary = {
    totalMinutes: 0,
    focusedMinutes: 0,
    distractionMinutes: 0,
    meetingMinutes: 0,
    busyworkMinutes: 0,
    breakMinutes: 0,
    productiveRatio: 0,
  };

  for (const session of sessions) {
    summary.totalMinutes += session.durationMinutes;
    summary.focusedMinutes += session.focusedMinutes;
    summary.distractionMinutes += session.distractedMinutes;

    if (session.category === "meeting") summary.meetingMinutes += session.durationMinutes;
    if (session.category === "busywork") summary.busyworkMinutes += session.durationMinutes;
    if (session.category === "break") summary.breakMinutes += session.durationMinutes;
    if (session.category === "distraction") summary.distractionMinutes += session.durationMinutes;
  }

  summary.productiveRatio =
    summary.totalMinutes === 0
      ? 0
      : Number(((summary.focusedMinutes / summary.totalMinutes) * 100).toFixed(1));

  return summary;
}

export function getDailySeries(sessions: WorkSession[], days = 7) {
  const start = startOfDay(subDays(new Date(), days - 1));

  return Array.from({ length: days }).map((_, index) => {
    const day = subDays(new Date(), days - 1 - index);
    const label = format(day, "EEE");
    const daySessions = sessions.filter((session) => {
      const started = parseISO(session.startedAt);
      return started >= startOfDay(day) && started < startOfDay(subDays(day, -1));
    });

    const total = daySessions.reduce((acc, cur) => acc + cur.durationMinutes, 0);
    const focused = daySessions.reduce((acc, cur) => acc + cur.focusedMinutes, 0);

    return {
      day: label,
      focused,
      nonProductive: Math.max(total - focused, 0),
    };
  });
}

export function getRecentSessionLabel(session: WorkSession) {
  const start = parseISO(session.startedAt);
  const end = parseISO(session.endedAt);
  const mins = Math.max(differenceInMinutes(end, start), 1);
  return `${format(start, "MMM d, HH:mm")} • ${mins} min`;
}
