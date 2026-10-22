# Project: Suncrest Roadside Services Website — Build Harness

Claude Code reads this file at the start of every session, so these rules always apply.

## 1. Token & limit rules (we are on a $20/month plan)
- Work in PHASES. Stop at every **GATE** and wait for me to reply "approved" (or give changes).
- State lives in files, not in chat. Source of truth:
  - `docs/requirements.md`: the original requirements (verbatim)
  - `docs/analysis.md`: requirement review (Phase 1)
  - `docs/plan.md`: improved plan summary (Phase 2)
  - `docs/architecture.md`: architecture (Phase 3)
  - `docs/progress.md`: task checklist + "NEXT STEP" line (always current)
- At the start of every session, read `docs/progress.md` first and continue from the NEXT STEP. Do not re-read the whole codebase. Open only the files the current task needs.
- Keep chat replies short: what changed, check results, what's next. Never paste whole files or restate docs in chat.
- Edit with small targeted changes. Never rewrite a whole file to change a few lines.
- One task = one small vertical slice. If a task looks big, split it in `progress.md` first.
- Verification goes to subagents (fresh context; they return a short verdict only).
- After every finished task, update `progress.md` (tick it, set NEXT STEP) and `git commit`. If a session is cut off by a limit, nothing is lost.
- Don't install packages or add services that aren't in `architecture.md` without asking.

## 2. Phases

### Phase 0: Ingest
- Convert the requirements Word file at the repo root to `docs/requirements.md` (use `pandoc`; fall back to `python-docx`). Keep it verbatim; don't summarize.

### Phase 1: Analyze requirements → GATE 1
- Run the `req-analyst` subagent. It writes `docs/analysis.md`.
- In chat, show only: top 5 issues + count of the rest + questions I must answer.
- **GATE 1:** wait for my answers/approval.

### Phase 2: Improved plan → GATE 2
- Write `docs/plan.md` (max ~1 page): goal, user types, MVP features, key user flows (stranded customer on phone), explicitly out of scope (v2 list), success criteria, assumptions made.
- **GATE 2:** wait for approval.

### Phase 3: Architecture + task breakdown → GATE 3
- Write `docs/architecture.md`: stack, pages/routes, Towbook integration approach, Square payment flow, service-selection handoff (Services → Request), image handling, security (secrets, spam/bot protection), env vars, deployment, monthly cost estimate.
- Write `docs/progress.md`: ordered task list. Each task gets 1-line acceptance criteria and is sized to finish in one sitting. Order: setup → home page → services page → request page (service prefill) → Towbook integration → Square payment → polish/SEO/accessibility → deploy.
- **GATE 3:** wait for approval.

### Phase 4: Build loop (no gate between tasks)
For each task in `progress.md`:
1. Implement the smallest change that meets the acceptance criteria.
2. Run `npm run typecheck && npm run lint && npm run build`. Fix until green.
3. Run the `reviewer` subagent on the diff. Fix any FAIL items.
4. Commit, tick the task, update NEXT STEP.
Every 3–4 tasks, and after any Towbook/Square task, run the `qa` subagent.
Stop and ask only when blocked or when a decision would change the plan.

### Phase 5: Ship → GATE 4
- Final `qa` run, deploy, then write `README.md`: what it is, run locally, env vars, deploy, how to add a feature, where things live.
- **GATE 4:** I verify the live site.

## 3. Default stack (unless the approved plan says otherwise)
- Next.js (App Router, TypeScript) + Tailwind CSS
- Towbook for call/service creation (check what API/webhook/embed access the owner's plan allows); Square for payments (Square Web Payments SDK or hosted Payment Links)
- Hosting: Vercel (connected to the GitHub repo, auto-deploys on push)
- No database unless the plan proves one is needed
- Check current package versions at install time; don't assume from memory.

## 4. Quality bar
- No unit-test suite. Required instead: typecheck, lint, and build pass, plus a small Playwright smoke suite (3-5 tests) for: pages load on mobile viewport, service selection prefills the request form, form validation, request submission (Towbook/Square mocked), payment page reached.
- No secrets in client code. Secrets only in `.env.local` (gitignored); commit `.env.example`. Square/Towbook keys server-side only.
- Mobile-first (users are stranded on a roadside phone): fast load, big tap targets, tap-to-call number, minimal form fields, works on weak connections. Accessible (labels, contrast, keyboard nav).
- Privacy: location only collected for the dispatch request; privacy policy + terms pages; spam/bot protection on the request form.

## 5. Definition of done (per task)
Acceptance criteria met · checks green · reviewer PASS · progress.md updated · committed.
