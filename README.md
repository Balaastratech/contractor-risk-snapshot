# Contractor Risk Snapshot — Real-Time Contractor Misclassification Analyzer

Contractor Risk Snapshot is a free, research-focused tool that helps founders and teams
spot misclassification risk signals inside contractor clauses in under 30 seconds.

- Paste any contract clause
- The system detects “employee-like” control signals
- It assigns a weighted risk score (0–100)
- It maps the score to LOW / MEDIUM / HIGH / CRITICAL
- It generates an evidence list explaining each match
- Results appear instantly with no login and no storage

> **Not legal advice.** This is a research prototype and does not replace counsel.

---

## Tech stack

- Next.js (App Router)
- React
- Tailwind CSS
- Built-in API route at `/api/risk-snapshot`
- Deployed for free on Vercel
- Works on Windows and macOS (no Unix-specific commands)

---

## Local setup

```powershell
npm install
npm run dev
```

Then open `http://localhost:3000/tools/risk-snapshot`.

For full details, see in-app comments and API implementation.
