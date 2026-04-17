"use client";

import { useState } from "react";
import { addMinutes } from "date-fns";

import { addSession, loadSessions, saveSessions } from "@/lib/session-storage";
import type { SessionCategory, WorkSession } from "@/types/session";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const categories: SessionCategory[] = [
  "focused-work",
  "meeting",
  "busywork",
  "distraction",
  "break",
];

interface SessionLoggerProps {
  onAdded: (sessions: WorkSession[]) => void;
}

export function SessionLogger({ onAdded }: SessionLoggerProps) {
  const [minutes, setMinutes] = useState(30);
  const [project, setProject] = useState("");
  const [notes, setNotes] = useState("");
  const [category, setCategory] = useState<SessionCategory>("focused-work");

  const onSave = () => {
    const end = new Date();
    const start = addMinutes(end, -minutes);

    const session: WorkSession = {
      id: crypto.randomUUID(),
      startedAt: start.toISOString(),
      endedAt: end.toISOString(),
      durationMinutes: minutes,
      focusedMinutes: category === "focused-work" ? minutes : 0,
      distractedMinutes: category === "distraction" ? minutes : 0,
      category,
      project: project.trim() || "Unspecified",
      notes: notes.trim(),
    };

    const next = addSession(session);
    onAdded(next);
    setProject("");
    setNotes("");
  };

  const onResetAll = () => {
    saveSessions([]);
    onAdded(loadSessions());
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manual Log</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 text-sm">
            <span className="text-slate-300">Category</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value as SessionCategory)}
              className="w-full rounded-md border border-[#2a3441] bg-[#0d1117] px-3 py-2 text-sm"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-2 text-sm">
            <span className="text-slate-300">Minutes</span>
            <input
              type="number"
              min={1}
              max={720}
              value={minutes}
              onChange={(event) => setMinutes(Number(event.target.value))}
              className="w-full rounded-md border border-[#2a3441] bg-[#0d1117] px-3 py-2 text-sm"
            />
          </label>
        </div>

        <label className="space-y-2 text-sm">
          <span className="text-slate-300">Project</span>
          <input
            value={project}
            onChange={(event) => setProject(event.target.value)}
            placeholder="Client redesign, API docs, bugfix sprint"
            className="w-full rounded-md border border-[#2a3441] bg-[#0d1117] px-3 py-2 text-sm"
          />
        </label>

        <label className="space-y-2 text-sm">
          <span className="text-slate-300">Notes</span>
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={3}
            placeholder="What actually happened during this block?"
            className="w-full rounded-md border border-[#2a3441] bg-[#0d1117] px-3 py-2 text-sm"
          />
        </label>

        <div className="flex flex-wrap gap-3">
          <Button onClick={onSave}>Add Session</Button>
          <Button variant="secondary" onClick={onResetAll}>
            Clear All Sessions
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
