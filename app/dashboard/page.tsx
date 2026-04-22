import { cookies } from "next/headers";
import { Activity, RefreshCw } from "lucide-react";
import { AppNav } from "@/components/AppNav";
import { CloudSyncPanel } from "@/components/CloudSyncPanel";
import { ProductivityChart } from "@/components/ProductivityChart";
import { SessionLogger } from "@/components/SessionLogger";
import { SessionTable } from "@/components/SessionTable";
import { Timer } from "@/components/Timer";
import { WeeklyReport } from "@/components/WeeklyReport";
import { PaywallGate } from "@/components/PaywallGate";
import { ACCESS_COOKIE_NAME, ACCESS_COOKIE_VALUE } from "@/lib/access";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const paid = cookieStore.get(ACCESS_COOKIE_NAME)?.value === ACCESS_COOKIE_VALUE;

  return (
    <>
      <AppNav />
      {!paid ? (
        <PaywallGate
          title="Dashboard Is Locked"
          description="The tracking workspace is available on the Honest Plan. Start your subscription to unlock timer, reports, and sync."
        />
      ) : (
        <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
          <section className="rounded-xl border border-[var(--border)] bg-[#0f141c] p-5">
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#9ecbff]">
              <Activity className="h-4 w-4" />
              Honest Productivity Workspace
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">Dashboard</h1>
            <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
              Track focused sessions in real time, log missed blocks, and review weekly patterns that actually reflect output.
            </p>
          </section>

          <Timer />
          <div className="grid gap-6 xl:grid-cols-2">
            <SessionLogger />
            <CloudSyncPanel />
          </div>
          <WeeklyReport />
          <ProductivityChart />
          <SessionTable />
          <section className="rounded-lg border border-[var(--border)] bg-[#0f141c] p-4 text-sm text-[var(--muted)]">
            <p className="flex items-center gap-2 font-medium text-[var(--foreground)]">
              <RefreshCw className="h-4 w-4 text-[#79c0ff]" />
              Weekly planning rule
            </p>
            Estimate next week based on productive hours, not total desk time. This removes chronic overcommitment and protects your energy.
          </section>
        </main>
      )}
    </>
  );
}
