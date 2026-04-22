"use client";

import { format } from "date-fns";
import { Trash2 } from "lucide-react";
import { categoryLabels, formatMinutes } from "@/lib/session-tracker";
import { useSessionStore } from "@/lib/use-session-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function SessionTable() {
  const sessions = useSessionStore((state) => state.sessions);
  const deleteSession = useSessionStore((state) => state.deleteSession);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Session History</CardTitle>
        <CardDescription>
          Every tracked block, including distractions. Delete mistakes, not inconvenient truth.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {sessions.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">No sessions yet. Start the timer or log one manually.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--muted)]">
                  <th className="px-2 py-2 font-medium">Date</th>
                  <th className="px-2 py-2 font-medium">Category</th>
                  <th className="px-2 py-2 font-medium">Project</th>
                  <th className="px-2 py-2 font-medium">Duration</th>
                  <th className="px-2 py-2 font-medium">Source</th>
                  <th className="px-2 py-2 font-medium">Notes</th>
                  <th className="px-2 py-2" />
                </tr>
              </thead>
              <tbody>
                {sessions.map((session) => (
                  <tr key={session.id} className="border-b border-[var(--border)]/60 align-top">
                    <td className="px-2 py-3 text-[var(--muted)]">
                      {format(new Date(session.startedAt), "MMM d, HH:mm")}
                    </td>
                    <td className="px-2 py-3">{categoryLabels[session.category]}</td>
                    <td className="px-2 py-3">{session.project}</td>
                    <td className="px-2 py-3">{formatMinutes(session.durationMinutes)}</td>
                    <td className="px-2 py-3 capitalize text-[var(--muted)]">{session.source}</td>
                    <td className="max-w-[280px] px-2 py-3 text-[var(--muted)]">{session.notes}</td>
                    <td className="px-2 py-3">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Delete session"
                        onClick={() => deleteSession(session.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
