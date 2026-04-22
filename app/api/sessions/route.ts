import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { ACCESS_COOKIE_NAME, ACCESS_COOKIE_VALUE, USER_COOKIE_NAME } from "@/lib/access";
import { getSessionsForUser, setSessionsForUser } from "@/lib/db";

const sessionSchema = z.object({
  id: z.string(),
  category: z.enum(["focused", "meeting", "planning", "support", "busywork", "distraction", "break"]),
  project: z.string(),
  notes: z.string(),
  startedAt: z.string(),
  endedAt: z.string(),
  durationMinutes: z.number(),
  source: z.enum(["timer", "manual"]),
  createdAt: z.string()
});

const payloadSchema = z.object({
  sessions: z.array(sessionSchema)
});

function accessDenied() {
  return NextResponse.json(
    { error: "Paid access is required to use sync." },
    { status: 403 }
  );
}

export async function GET(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const hasAccess = cookieHeader.includes(`${ACCESS_COOKIE_NAME}=${ACCESS_COOKIE_VALUE}`);
  if (!hasAccess) {
    return accessDenied();
  }

  const userCookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${USER_COOKIE_NAME}=`));

  const userId = userCookie?.split("=")[1] ?? randomUUID();
  const sessions = await getSessionsForUser(userId);

  const response = NextResponse.json({ sessions });
  if (!userCookie) {
    response.cookies.set(USER_COOKIE_NAME, userId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 365
    });
  }

  return response;
}

export async function POST(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const hasAccess = cookieHeader.includes(`${ACCESS_COOKIE_NAME}=${ACCESS_COOKIE_VALUE}`);
  if (!hasAccess) {
    return accessDenied();
  }

  const body = await request.json();
  const parsed = payloadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const userCookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${USER_COOKIE_NAME}=`));
  const userId = userCookie?.split("=")[1] ?? randomUUID();

  await setSessionsForUser(userId, parsed.data.sessions);

  const response = NextResponse.json({ success: true, count: parsed.data.sessions.length });
  if (!userCookie) {
    response.cookies.set(USER_COOKIE_NAME, userId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 365
    });
  }

  return response;
}
