"use client";

import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CinematicHero from "../components/CinematicHero";

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <Header />
      <main className="flex-1">
        <section className="border-b border-slate-900 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
          <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-10 md:flex-row md:items-center md:py-14">
            <div className="flex-1 space-y-4">
              <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Contractor Risk Snapshot
              </h1>
              <p className="max-w-xl text-sm text-slate-300 sm:text-base">
                A 3D cinematic, research-first demo for spotting misclassification risk in
                contractor clauses. Paste a clause, get an instant risk score, and use the
                evidence list to drive better conversations with founders, finance, and legal.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/tools/risk-snapshot"
                  className="inline-flex items-center justify-center rounded-md bg-sky-500 px-5 py-2.5 text-sm font-medium text-slate-950 shadow hover:bg-sky-400"
                >
                  Open Contractor Risk Snapshot
                </Link>
                <span className="text-xs text-slate-400">
                  No login. No storage. Heuristic only — ready for an AI upgrade.
                </span>
              </div>
            </div>
            <div className="mt-6 max-h-[320px] flex-1 md:mt-0">
              <CinematicHero />
            </div>
          </div>
        </section>
        <section className="mx-auto flex max-w-4xl flex-col gap-4 px-4 py-8 text-sm text-slate-300">
          <p>
            This is a free, research-focused snapshot — not a full misclassification engine.
            It is ideal as a lead magnet, workshop asset, or outreach tool that sparks deeper
            conversations about global contractor compliance.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
