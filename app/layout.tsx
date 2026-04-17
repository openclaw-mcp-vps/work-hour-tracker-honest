import type { Metadata } from "next";
import Link from "next/link";
import { Toaster } from "react-hot-toast";

import "@/app/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://work-hour-tracker-honest.app"),
  title: "Work Hour Tracker Honest | Track Real Productive Hours",
  description:
    "Track real productive work vs distractions, meetings, and busywork. See where your hours truly go and plan with honesty.",
  openGraph: {
    title: "Work Hour Tracker Honest",
    description:
      "A time tracker that separates real productive output from distractions and busywork.",
    url: "https://work-hour-tracker-honest.app",
    siteName: "Work Hour Tracker Honest",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Work Hour Tracker Honest",
    description:
      "Stop overestimating productive time. Track focused output honestly and price your work better.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="border-b border-[#2a3441] bg-[#0d1117]/95 backdrop-blur">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="font-semibold tracking-wide text-emerald-300">
              Work Hour Tracker Honest
            </Link>
            <nav className="flex items-center gap-4 text-sm text-slate-300">
              <Link href="/dashboard" className="hover:text-emerald-300">
                Dashboard
              </Link>
              <Link href="/timer" className="hover:text-emerald-300">
                Timer
              </Link>
              <Link href="/reports" className="hover:text-emerald-300">
                Reports
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#11161e",
              color: "#e6edf3",
              border: "1px solid #2a3441",
            },
          }}
        />
      </body>
    </html>
  );
}
