import { appendFile, mkdir } from "fs/promises";
import path from "path";

import { NextRequest, NextResponse } from "next/server";

import { verifyWebhookSignature } from "@/lib/lemonsqueezy";

const logFile = path.join(process.cwd(), ".data", "lemonsqueezy-events.log");

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-signature");

  if (!verifyWebhookSignature(rawBody, signature)) {
    return NextResponse.json({ ok: false, error: "invalid_signature" }, { status: 401 });
  }

  await mkdir(path.dirname(logFile), { recursive: true });
  await appendFile(logFile, `${new Date().toISOString()} ${rawBody}\n`);

  return NextResponse.json({ ok: true });
}
