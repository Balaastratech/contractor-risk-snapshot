"use client";

import { useState } from "react";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import RiskScoreBadge from "../../../components/RiskScoreBadge";

type SnapshotResult = {
  riskScore: number;
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  evidence: string[];
};

export default function RiskSnapshotPage() {
  const [clause, setClause] = useState("");
  const [result, setResult] = useState<SnapshotResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    setError("");
    setResult(null);

    if (!clause.trim()) {
      setError("Paste a contract clause to analyze.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/risk-snapshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clause })
      });

      const data = (await response.json().catch(() => ({}))) as Partial<SnapshotResult> & {
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data?.error || "Unexpected error analyzing clause.");
      }

      if (
        typeof data.riskScore === "number" &&
        typeof data.riskLevel === "string" &&
        Array.isArray(data.evidence)
      ) {
        setResult(data as SnapshotResult);
      } else {
        throw new Error("Unexpected response format from analyzer.");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <Header />
      <main className="flex-1">
        <section className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Contractor Risk Snapshot
            </h1>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              Paste any contractor clause and get an instant, rule based view of
              misclassification risk. Designed as a free research tool to start better
              conversations with founders, finance, and legal not to replace legal advice.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-[minmax(0,2fr),minmax(0,1.4fr)]">
            {/* Left: Input */}
            <div className="flex flex-col gap-3">
              <label
                htmlFor="clause"
                className="text-sm font-medium text-slate-200"
              >
                Contract clause
              </label>
              <textarea
                id="clause"
                rows={12}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 shadow-sm outline-none ring-0 ring-offset-0 placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/60"
                placeholder="Example: The contractor will work 40 hours per week, attend all team meetings, complete mandatory onboarding, and provide daily status reports to their manager..."
                value={clause}
                onChange={(e) => setClause(e.target.value)}
              />

              {error && (
                <p className="text-sm text-rose-400">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={isLoading}
                  className="inline-flex items-center justify-center rounded-md bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 shadow hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading ? "Analyzing hellip;" : "Analyze clause"}
                </button>
                <p className="text-xs text-slate-400">
                  No login. No data stored. Purely heuristic, rule based analysis.
                </p>
              </div>

              <div className="mt-4 rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-xs text-slate-300">
                <p className="font-semibold text-slate-100">
                  What is this tool actually doing?
                </p>
                <p className="mt-1">
                  It scans for employee like control signals hourly pay, full time
                  hours, exclusivity, mandatory meetings, training, office requirements,
                  and daily reporting. Each pattern adds weighted points up to 100 and is
                  explained in the evidence list.
                </p>
              </div>
            </div>

            {/* Right: Result panel */}
            <aside className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <h2 className="text-sm font-semibold text-slate-100">
                Snapshot result
              </h2>

              {result ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <RiskScoreBadge
                      score={result.riskScore}
                      level={result.riskLevel}
                    />
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Evidence found
                    </h3>
                    {result.evidence && result.evidence.length > 0 ? (
                      <ul className="mt-2 space-y-1 text-xs text-slate-100">
                        {result.evidence.map((item, idx) => (
                          <li key={idx} className="flex gap-2">
                            <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-slate-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-xs text-emerald-300">
                        No obvious employee like control signals were detected in this
                        clause. That does not guarantee compliance classification depends
                        on the full agreement, working relationship, and local rules.
                      </p>
                    )}
                  </div>

                  <div className="rounded-md bg-slate-900/80 p-3 text-xs text-slate-300">
                    <p className="font-semibold text-slate-100">
                      Research prototype only
                    </p>
                    <p className="mt-1">
                      This tool is built as a research and education asset. It is not legal,
                      tax, or employment advice, and it does not account for jurisdictional
                      tests like CA AB5 or UK IR35. Use the output to frame better questions
                      with qualified counsel.
                    </p>
                  </div>

                  <div className="rounded-md border border-sky-700/60 bg-sky-950/40 p-3 text-xs text-sky-100">
                    <p className="font-semibold">
                      Turn this into a conversation starter
                    </p>
                    <p className="mt-1">
                      Paste a few real clauses, screenshot the output, and include it in
                      investor updates, board packs, or founder communities. Replace this
                      text with your preferred CTA (Calendly, email, or DM link) to offer
                      deeper reviews, a misclassification playbook, or early access to an
                      AI powered version.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-xs text-slate-300">
                  <p>
                    Paste a clause on the left and click <span className="font-semibold">Analyze clause</span>.
                    You&apos;ll get:
                  </p>
                  <ul className="list-disc space-y-1 pl-4">
                    <li>Risk score from 0 to 100 mapped to LOW / MEDIUM / HIGH / CRITICAL</li>
                    <li>Evidence list of each pattern that looked employee like</li>
                    <li>Language you can reuse in founder, finance, or legal discussions</li>
                  </ul>
                  <p className="pt-1 text-slate-400">
                    Typical red flags include hourly pay, fixed full time hours, strict
                    schedules, exclusivity, mandatory team meetings and training, office
                    requirements, and daily reporting obligations.
                  </p>
                </div>
              )}
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
