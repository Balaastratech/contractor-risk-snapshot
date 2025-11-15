# Contractor Risk Snapshot — 3D Cinematic Next.js Project

Contractor Risk Snapshot is a free, research-focused tool that helps founders and teams
spot misclassification risk signals inside contractor clauses in under 30 seconds, now
wrapped in a 3D cinematic hero experience.

- Paste any contract clause
- The system detects “employee-like” control signals
- It assigns a weighted risk score (0–100)
- It maps the score to LOW / MEDIUM / HIGH / CRITICAL
- It generates an evidence list explaining each match
- Results appear instantly with no login and no storage

> **Not legal advice.** This is a research prototype and does not replace counsel.

---

## Tech stack

- Next.js (App Router, TypeScript)
- React + Tailwind CSS
- React Three Fiber + Drei for 3D hero
- Built-in API routes:
  - `/api/risk-snapshot` — rule-based clause analyzer
  - `/api/feedback` — optional feedback endpoint using SMTP
- Deployed for free on Vercel
- Works on Windows and macOS (no Unix-specific commands)

---

## Quick start

### 1. Install dependencies

```bash
npm install
```

### 2. Create `.env.local` (optional SMTP for feedback)

```text
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-pass
SMTP_FROM=from@example.com
EMAIL_TO=you@example.com
```

If you don’t want to use raw SMTP, you can plug Mailgun/SendGrid or Vercel Email
integrations instead and point the `/api/feedback` route at those.

### 3. Run dev server

```bash
npm run dev
```

Then open:

- Home: http://localhost:3000
- Tool: http://localhost:3000/tools/risk-snapshot

---

## 3D cinematic notes

- The 3D hero uses a lightweight procedural scene by default (orb + ring).
- To swap in a real GLTF model:
  - Put the model in `public/models/your-model.glb`.
  - Load it with `useGLTF` from `@react-three/drei` and render it via
    `<primitive object={gltf.scene} />` inside the scene component.
- For production, keep mobile performance healthy by limiting device pixel ratio
  (DPR). This project caps DPR at `1.5` in the 3D canvas.

---

## Risk analyzer notes

- `/api/risk-snapshot` is a rule-based, deterministic analyzer.
- Future upgrade: replace or augment it with a real AI API call while keeping
  the rule-based evidence as features.

---

## Deployment tips

- Add your env vars in the Vercel dashboard for production (SMTP, if used).
- For production, consider hosting heavy assets on a CDN.
- Pre-render key pages (`/` and `/tools/risk-snapshot`) using Vercel’s defaults.
- For long-term usage, add server-side logging and rate limiting around
  `/api/feedback` and any future AI-driven routes.
