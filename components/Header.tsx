"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-sky-500 text-xs font-bold text-slate-950">
            CR
          </span>
          <span className="text-sm font-semibold tracking-tight text-slate-50">
            Contractor Risk Snapshot
          </span>
        </Link>
        <nav className="hidden text-xs text-slate-400 sm:flex sm:items-center sm:gap-4">
          <Link href="/feedback" className="hover:text-slate-100">
            Feedback
          </Link>
          <a
            href="#"
            className="hover:text-slate-100"
            aria-label="Replace this link with your real contact or DM URL"
          >
            Early access / DM
          </a>
        </nav>
      </div>
    </header>
  );
}
