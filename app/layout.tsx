import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"]
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://workhourtrackerhonest.com"),
  title: "Work Hour Tracker Honest | Track Actual Productive Hours",
  description:
    "Stop guessing your productivity. Track focused work vs distractions, meetings, and busywork with private, honest reporting.",
  openGraph: {
    title: "Work Hour Tracker Honest",
    description:
      "Track where your hours really go so you can plan accurately, bill fairly, and avoid burnout.",
    type: "website",
    url: "https://workhourtrackerhonest.com"
  },
  twitter: {
    card: "summary_large_image",
    title: "Work Hour Tracker Honest",
    description: "Know your true productive hours every week."
  },
  keywords: [
    "time tracker",
    "productivity analytics",
    "focus tracking",
    "consultant billing",
    "remote work"
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
