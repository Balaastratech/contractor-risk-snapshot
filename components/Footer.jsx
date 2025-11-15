export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/80">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Contractor Risk Snapshot is a research prototype. It does not provide legal,
          tax, or employment advice and may not reflect the rules in your jurisdiction.
        </p>
        <p className="text-[11px] text-slate-600">
          Built to be shared in founder chats, investor updates, and compliance workshops.
        </p>
      </div>
    </footer>
  );
}
