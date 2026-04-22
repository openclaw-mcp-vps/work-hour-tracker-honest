"use client";

import { useEffect, useMemo, useState } from "react";
import { Pause, Play, Square } from "lucide-react";
import { categoryLabels, categoryIsProductive, formatMinutes } from "@/lib/session-tracker";
import { useSessionStore } from "@/lib/use-session-store";
import type { SessionCategory } from "@/types/session";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function formatElapsed(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600)
    .toString()
    .padStart(2, "0");
  const minutes = Math.floor((totalSeconds % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const seconds = Math.floor(totalSeconds % 60)
    .toString()
    .padStart(2, "0");

  return `${hours}:${minutes}:${seconds}`;
}

const categories: SessionCategory[] = [
  "focused",
  "planning",
  "support",
  "meeting",
  "busywork",
  "distraction",
  "break"
];

export function Timer() {
  const { sessions, activeSession, startSession, stopSession, cancelSession } = useSessionStore();
  const [category, setCategory] = useState<SessionCategory>(activeSession?.category ?? "focused");
  const [project, setProject] = useState(activeSession?.project ?? "");
  const [notes, setNotes] = useState(activeSession?.notes ?? "");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!activeSession) {
      return;
    }

    const timer = window.setInterval(() => {
      setTick((value) => value + 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [activeSession]);

  useEffect(() => {
    if (activeSession) {
      setCategory(activeSession.category);
      setProject(activeSession.project);
      setNotes(activeSession.notes);
    }
  }, [activeSession]);

  const elapsedSeconds = useMemo(() => {
    if (!activeSession) {
      return 0;
    }

    return Math.max(
      0,
      Math.round((Date.now() - new Date(activeSession.startedAt).getTime()) / 1000)
    );
  }, [activeSession, tick]);

  const todayMinutes = useMemo(() => {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    return sessions
      .filter((session) => new Date(session.startedAt).getTime() >= todayStart.getTime())
      .reduce((sum, session) => sum + session.durationMinutes, 0);
  }, [sessions]);

  const todayProductiveMinutes = useMemo(() => {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    return sessions
      .filter(
        (session) =>
          new Date(session.startedAt).getTime() >= todayStart.getTime() &&
          categoryIsProductive(session.category)
      )
      .reduce((sum, session) => sum + session.durationMinutes, 0);
  }, [sessions]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Session Timer</CardTitle>
        <CardDescription>
          Track what you are actually doing right now. Label distractions honestly so your report stays useful.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="rounded-xl border border-[#1f6feb]/30 bg-[#0b1a2a] p-6 text-center">
          <p className="text-sm uppercase tracking-[0.18em] text-[#79c0ff]">Current Session</p>
          <p className="mt-2 text-5xl font-semibold tabular-nums tracking-tight sm:text-6xl">
            {formatElapsed(elapsedSeconds)}
          </p>
          {activeSession ? (
            <p className="mt-2 text-sm text-[#9ecbff]">{categoryLabels[activeSession.category]}</p>
          ) : (
            <p className="mt-2 text-sm text-[#9ecbff]">No active session</p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="timer-category">Category</Label>
            <select
              id="timer-category"
              className="h-10 w-full rounded-md border border-[var(--border)] bg-[#0f141c] px-3 text-sm"
              value={category}
              onChange={(event) => setCategory(event.target.value as SessionCategory)}
            >
              {categories.map((option) => (
                <option key={option} value={option}>
                  {categoryLabels[option]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="timer-project">Project / Client</Label>
            <Input
              id="timer-project"
              placeholder="Client website redesign"
              value={project}
              onChange={(event) => setProject(event.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="timer-notes">Session notes</Label>
          <Textarea
            id="timer-notes"
            placeholder="What outcome are you aiming for in this session?"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!activeSession ? (
            <Button
              onClick={() =>
                startSession({
                  category,
                  project,
                  notes
                })
              }
            >
              <Play className="mr-2 h-4 w-4" />
              Start Session
            </Button>
          ) : (
            <>
              <Button
                variant="danger"
                onClick={() =>
                  stopSession({
                    category,
                    project,
                    notes
                  })
                }
              >
                <Square className="mr-2 h-4 w-4" />
                Stop & Save
              </Button>
              <Button variant="secondary" onClick={cancelSession}>
                <Pause className="mr-2 h-4 w-4" />
                Cancel Session
              </Button>
            </>
          )}
        </div>

        <div className="grid gap-3 rounded-lg border border-[var(--border)] bg-[#0f141c] p-4 sm:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">Today Logged</p>
            <p className="mt-1 text-xl font-semibold">{formatMinutes(todayMinutes)}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">Today Productive</p>
            <p className="mt-1 text-xl font-semibold text-[var(--accent)]">{formatMinutes(todayProductiveMinutes)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
