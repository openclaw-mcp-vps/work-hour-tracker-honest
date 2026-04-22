import { cookies } from "next/headers";
import { AppNav } from "@/components/AppNav";
import { PaywallGate } from "@/components/PaywallGate";
import { ProductivityChart } from "@/components/ProductivityChart";
import { SessionTable } from "@/components/SessionTable";
import { WeeklyReport } from "@/components/WeeklyReport";
import { ACCESS_COOKIE_NAME, ACCESS_COOKIE_VALUE } from "@/lib/access";

export default async function ReportsPage() {
  const cookieStore = await cookies();
  const paid = cookieStore.get(ACCESS_COOKIE_NAME)?.value === ACCESS_COOKIE_VALUE;

  return (
    <>
      <AppNav />
      {!paid ? (
        <PaywallGate
          title="Reports Are Locked"
          description="Unlock your weekly productivity analytics and session history with the Honest Plan."
        />
      ) : (
        <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
          <section className="rounded-xl border border-[var(--border)] bg-[#0f141c] p-5">
            <h1 className="text-3xl font-semibold tracking-tight">Reports</h1>
            <p className="mt-2 max-w-3xl text-sm text-[var(--muted)]">
              Review where your hours actually went this week and compare that with last week so future estimates are realistic.
            </p>
          </section>
          <WeeklyReport />
          <ProductivityChart />
          <SessionTable />
        </main>
      )}
    </>
  );
}
