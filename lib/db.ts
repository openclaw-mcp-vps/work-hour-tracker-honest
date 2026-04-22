import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { WorkSession } from "@/types/session";

interface PurchaseEntry {
  email: string;
  firstSeenAt: string;
  lastSeenAt: string;
  events: string[];
}

interface PersistedDb {
  purchases: Record<string, PurchaseEntry>;
  sessions: Record<string, WorkSession[]>;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "tracker-db.json");

const DEFAULT_DB: PersistedDb = {
  purchases: {},
  sessions: {}
};

async function ensureDbFile(): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  try {
    await readFile(DB_PATH, "utf8");
  } catch {
    await writeFile(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), "utf8");
  }
}

async function readDb(): Promise<PersistedDb> {
  await ensureDbFile();
  const raw = await readFile(DB_PATH, "utf8");

  try {
    const parsed = JSON.parse(raw) as PersistedDb;
    return {
      purchases: parsed.purchases ?? {},
      sessions: parsed.sessions ?? {}
    };
  } catch {
    return DEFAULT_DB;
  }
}

async function writeDb(db: PersistedDb): Promise<void> {
  await ensureDbFile();
  await writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf8");
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function recordPaidEmail(email: string, eventId: string): Promise<void> {
  const normalized = normalizeEmail(email);
  if (!normalized) {
    return;
  }

  const db = await readDb();
  const existing = db.purchases[normalized];
  const now = new Date().toISOString();

  db.purchases[normalized] = {
    email: normalized,
    firstSeenAt: existing?.firstSeenAt ?? now,
    lastSeenAt: now,
    events: Array.from(new Set([...(existing?.events ?? []), eventId]))
  };

  await writeDb(db);
}

export async function hasPaidEmail(email: string): Promise<boolean> {
  const normalized = normalizeEmail(email);
  if (!normalized) {
    return false;
  }

  const db = await readDb();
  return Boolean(db.purchases[normalized]);
}

export async function getSessionsForUser(userId: string): Promise<WorkSession[]> {
  const db = await readDb();
  return db.sessions[userId] ?? [];
}

export async function setSessionsForUser(userId: string, sessions: WorkSession[]): Promise<void> {
  const db = await readDb();
  db.sessions[userId] = sessions;
  await writeDb(db);
}
