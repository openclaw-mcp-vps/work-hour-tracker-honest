"use client";

import { useEffect, useMemo, useState } from "react";
import { formatDistanceStrict } from "date-fns";
import { Pause, Play, Square } from "lucide-react";
import toast from "react-hot-toast";

import { useTimerStore } from "@/lib/use-timer-store";
import { addSession } from "@/lib/session-storage";
import type { SessionCategory, WorkSession } from "@/types/session";
import { DistractionTracker } from "@/components/DistractionTracker";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const categories: SessionCategory[] = [
  "focused-work",
  "meeting",
  "busywork",
  "distraction",
  "break",
];

interface TimerProps {
  onSessionSaved: (sessions: WorkSession[]) => void;
}

export function Timer({ onSessionSaved }: TimerProps) {
  const {
    running,
    elapsedSeconds,
    distractionSeconds,
    startedAt,
    setRunning,
    tick,
    addDistraction,
    reset,
    setStartedAt,
  } = useTimerStore();

  const [project, setProject] = useState("");
  const [notes, setNotes] = useState("");
  const [category, setCategory] = useState<SessionCategory>("focused-work");

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => tick(), 1000);
    return () => clearInterval(id);
  }, [running, tick]);

  const elapsedMinutes = Math.max(Math.round(elapsedSeconds / 60), 1);
  const distractedMinutes = Math.round(distractionSeconds / 60);

  const timerLabel = useMemo(() => {
    const reference = new Date(0);
    const date = new Date(elapsedSeconds * 1000);
    return formatDistanceStrict(reference, date, { unit: "minute" });
  }, [elapsedSeconds]);

  const handleStart = () => {
    if (!startedAt) {
      setStartedAt(new Date().toISOString());
    }
    setRunning(true);
  };

  const handlePause = () => {
    setRunning(false);
  };

  const handleStop = () => {
    if (!startedAt) return;

    const endedAt = new Date().toISOString();
    const focusedMinutes =
      category === "focused-work" ? Math.max(elapsedMinutes - distractedMinutes, 0) : 0;

    const session: WorkSession = {
      id: crypto.randomUUID(),
      startedAt,
      endedAt,
      durationMinutes: elapsedMinutes,
      focusedMinutes,
      distractedMinutes,
      category,
      project: project.trim() || "Unspecified",
      notes: notes.trim(),
    };

    const next = addSession(session);
    onSessionSaved(next);
    reset();
    setProject("");
    setNotes("");

    toast.success(
      `Session saved: ${focusedMinutes} focused min / ${elapsedMinutes} total min`,
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Session Timer</CardTitle>
        <CardDescription>
          Track one block at a time. Hidden-tab time is counted as distraction.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <DistractionTracker running={running} onDistractedSeconds={addDistraction} />

        <div className="rounded-lg border border-[#2a3441] bg-[#0d1117] p-4">
          <p className="text-sm text-slate-300">Elapsed</p>
          <p className="text-3xl font-semibold text-emerald-300">{timerLabel}</p>
          <p className="mt-1 text-sm text-rose-300">Distraction: {distractedMinutes} min</p>
        </div>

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
            <span className="text-slate-300">Project</span>
            <input
              value={project}
              onChange={(event) => setProject(event.target.value)}
              placeholder="Client migration"
              className="w-full rounded-md border border-[#2a3441] bg-[#0d1117] px-3 py-2 text-sm"
            />
          </label>
        </div>

        <label className="space-y-2 text-sm">
          <span className="text-slate-300">Notes</span>
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={3}
            placeholder="What did you ship in this block?"
            className="w-full rounded-md border border-[#2a3441] bg-[#0d1117] px-3 py-2 text-sm"
          />
        </label>

        <div className="flex flex-wrap gap-3">
          <Button onClick={handleStart} disabled={running}>
            <Play className="size-4" />
            Start
          </Button>
          <Button variant="secondary" onClick={handlePause} disabled={!running}>
            <Pause className="size-4" />
            Pause
          </Button>
          <Button variant="danger" onClick={handleStop} disabled={elapsedSeconds < 10}>
            <Square className="size-4" />
            Stop and Save
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
