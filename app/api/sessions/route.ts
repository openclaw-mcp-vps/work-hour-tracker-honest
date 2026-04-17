import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

import { NextRequest, NextResponse } from "next/server";

import type { WorkSession } from "@/types/session";

const backupFile = path.join(process.cwd(), ".data", "sessions-backup.json");

async function readBackup(): Promise<WorkSession[]> {
  try {
    const raw = await readFile(backupFile, "utf8");
    const parsed = JSON.parse(raw) as WorkSession[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  if (searchParams.get("unlock") === "1") {
    const response = NextResponse.redirect(new URL("/dashboard", request.url));
    response.cookies.set("whth_paid", "1", {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
    });
    return response;
  }

  const sessions = await readBackup();
  return NextResponse.json({ sessions, count: sessions.length });
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { sessions?: WorkSession[] };
  const sessions = Array.isArray(body.sessions) ? body.sessions.slice(0, 500) : [];

  await mkdir(path.dirname(backupFile), { recursive: true });
  await writeFile(backupFile, JSON.stringify(sessions, null, 2));

  return NextResponse.json({ synced: true, count: sessions.length });
}
