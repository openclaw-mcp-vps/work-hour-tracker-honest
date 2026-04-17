"use client";

import { useEffect, useState } from "react";

import { Timer } from "@/components/Timer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { loadSessions } from "@/lib/session-storage";
import type { WorkSession } from "@/types/session";

export default function TimerPage() {
  const [sessions, setSessions] = useState<WorkSession[]>([]);

  useEffect(() => {
    setSessions(loadSessions());
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
      <Timer onSessionSaved={setSessions} />

      <Card>
        <CardHeader>
          <CardTitle>Today&apos;s Last Sessions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {sessions.slice(0, 5).map((session) => (
            <div key={session.id} className="rounded-md border border-[#2a3441] bg-[#0d1117] p-3 text-sm">
              <p className="font-medium text-white">{session.project}</p>
              <p className="text-slate-300">
                {session.category} • {session.focusedMinutes} focused / {session.durationMinutes} total min
              </p>
            </div>
          ))}
          {sessions.length === 0 ? (
            <p className="text-sm text-slate-400">No sessions logged yet.</p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
