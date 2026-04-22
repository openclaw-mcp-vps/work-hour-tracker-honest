import { cookies } from "next/headers";
import { AppNav } from "@/components/AppNav";
import { PaywallGate } from "@/components/PaywallGate";
import { SessionLogger } from "@/components/SessionLogger";
import { Timer } from "@/components/Timer";
import { ACCESS_COOKIE_NAME, ACCESS_COOKIE_VALUE } from "@/lib/access";

export default async function TimerPage() {
  const cookieStore = await cookies();
  const paid = cookieStore.get(ACCESS_COOKIE_NAME)?.value === ACCESS_COOKIE_VALUE;

  return (
    <>
      <AppNav />
      {!paid ? (
        <PaywallGate
          title="Timer Is Locked"
          description="Start your subscription to unlock live session tracking and honest manual logging."
        />
      ) : (
        <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
          <section className="rounded-xl border border-[var(--border)] bg-[#0f141c] p-5">
            <h1 className="text-3xl font-semibold tracking-tight">Timer</h1>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Run a live session while you work. If context switches happen, log them as they are so your report stays honest.
            </p>
          </section>
          <Timer />
          <SessionLogger />
        </main>
      )}
    </>
  );
}
