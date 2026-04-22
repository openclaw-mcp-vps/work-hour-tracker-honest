"use client";

import { useState } from "react";
import { CloudUpload, Download, ShieldAlert } from "lucide-react";
import { useSessionStore } from "@/lib/use-session-store";
import type { WorkSession } from "@/types/session";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface SyncResponse {
  sessions?: WorkSession[];
  error?: string;
}

export function CloudSyncPanel() {
  const sessions = useSessionStore((state) => state.sessions);
  const replaceAllSessions = useSessionStore((state) => state.replaceAllSessions);
  const [status, setStatus] = useState<string>("Local-only mode. Sync only if you want a backup.");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<"pull" | "push" | null>(null);

  async function pushToCloud() {
    setLoading("push");
    setError(null);

    try {
      const response = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessions })
      });
      const payload = (await response.json()) as SyncResponse;
      if (!response.ok) {
        throw new Error(payload.error ?? "Sync failed.");
      }
      setStatus(`Uploaded ${sessions.length} sessions to your private backup.`);
    } catch (syncError) {
      setError(syncError instanceof Error ? syncError.message : "Sync failed.");
    } finally {
      setLoading(null);
    }
  }

  async function pullFromCloud() {
    setLoading("pull");
    setError(null);

    try {
      const response = await fetch("/api/sessions", {
        method: "GET"
      });
      const payload = (await response.json()) as SyncResponse;
      if (!response.ok) {
        throw new Error(payload.error ?? "Download failed.");
      }
      replaceAllSessions(payload.sessions ?? []);
      setStatus(`Loaded ${payload.sessions?.length ?? 0} sessions from backup.`);
    } catch (syncError) {
      setError(syncError instanceof Error ? syncError.message : "Download failed.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Optional Cloud Sync</CardTitle>
        <CardDescription>
          Sessions are stored locally by default. Use this only if you want a server backup across devices.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={pullFromCloud} disabled={loading !== null}>
            <Download className="mr-2 h-4 w-4" />
            {loading === "pull" ? "Loading..." : "Load from Cloud"}
          </Button>
          <Button variant="secondary" onClick={pushToCloud} disabled={loading !== null}>
            <CloudUpload className="mr-2 h-4 w-4" />
            {loading === "push" ? "Uploading..." : "Backup to Cloud"}
          </Button>
        </div>

        <p className="text-sm text-[var(--muted)]">{status}</p>
        {error ? (
          <p className="flex items-center gap-2 text-sm text-[var(--danger)]">
            <ShieldAlert className="h-4 w-4" />
            {error}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
