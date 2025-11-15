"use client";

import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function FeedbackPage() {
  const [message, setMessage] = useState("");
  const [from, setFrom] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!message.trim()) {
      setError("Add a short note so we know what you think.");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, from })
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Unable to submit feedback.");
      }

      setStatus("success");
      setMessage("");
      setFrom("");
    } catch (err: any) {
      setStatus("error");
      setError(err.message || "Unable to submit feedback.");
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-50">
      <Header />
      <main className="flex-1">
        <section className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-10">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Feedback & early access
            </h1>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              This tool is a research prototype. If you have real clauses, edge cases, or
              ideas for jurisdiction-specific rules (CA AB5, UK IR35, etc.), share them
              here. Your input helps shape the next version.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-slate-100">
                Your feedback or use case
              </label>
              <textarea
                id="message"
                rows={6}
                className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 shadow-sm outline-none ring-0 ring-offset-0 placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/60"
                placeholder="Example: We’re hiring 20 contractors in 3 countries and want to flag clauses that might be risky under local rules..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="from" className="text-sm font-medium text-slate-100">
                Contact (optional)
              </label>
              <input
                id="from"
                type="email"
                className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 shadow-sm outline-none ring-0 ring-offset-0 placeholder:text-slate-500 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/60"
                placeholder="you@example.com"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              />
              <p className="text-xs text-slate-400">
                Optional, but helpful if you want a reply or early access invite.
              </p>
            </div>

            {error && <p className="text-sm text-rose-400">{error}</p>}

            {status === "success" && (
              <p className="text-sm text-emerald-400">
                Thanks for sending this in. If you left an email, we may follow up.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center justify-center rounded-md bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 shadow hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "submitting" ? "Sending…" : "Send feedback"}
            </button>

            <p className="pt-2 text-xs text-slate-500">
              This goes to a private inbox. Do not paste sensitive data or full contracts.
            </p>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  );
}
