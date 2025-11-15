import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contractor Risk Snapshot",
  description:
    "Real-time contractor misclassification analyzer with a 3D cinematic Next.js experience. Paste a clause and get an instant risk snapshot.",
  applicationName: "Contractor Risk Snapshot",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg"
  },
  openGraph: {
    title: "Contractor Risk Snapshot — Real-Time Contractor Misclassification Analyzer",
    description:
      "Paste any contractor clause and get an instant, rule-based misclassification risk score with evidence.",
    url: "https://contractor-risk-snapshot.vercel.app",
    siteName: "Contractor Risk Snapshot",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Contractor Risk Snapshot"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Contractor Risk Snapshot",
    description:
      "Real-time contractor misclassification analyzer — a free research tool for founders and compliance teams.",
    images: ["/og.png"]
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50 antialiased">
        <div className="flex min-h-screen flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
