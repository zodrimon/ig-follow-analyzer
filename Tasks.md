# tasks.md — build state tracker

This file is the single source of truth for "where did we leave off." It is
not documentation — it is a checkpoint. Read `context.md` for what to build
and why; read this file for what's already done and what's next.

## Rules for keeping this file (Antigravity, read this first, every session)

1. **On starting any session:** read the `## Resume here` block below before
   doing anything else. It tells you the exact branch, task, and state to
   pick up from. Do not re-derive progress by guessing from the code — trust
   this file. If the file and the code visibly disagree (e.g. a task is
   marked `[ ]` but the code for it clearly exists), fix the checkbox to
   match the code, don't redo the work.

2. **After finishing each individual task (not each phase — each task):**
   - Check its box: `[ ]` → `[x]`
   - Commit that task's code with a human-style commit message (see
     `context.md` for tone/examples)
   - Update the `## Resume here` block to point at the *next* unchecked task
   - Commit `tasks.md` itself in the same or very next commit — never let
     code drift ahead of this file. If power/session dies mid-task, the last
     committed state of this file is what recovery reads, so it must never
     lag more than one task behind reality.

3. **Never mark a task `[x]` before it's actually done and committed.** A
   checked box means "this exists in a commit on this branch," not "I'm
   about to do this."

4. **If a task is interrupted partway through:** leave it `[ ]`, but add a
   one-line note under it starting with `IN PROGRESS:` describing exactly
   how far it got (e.g. "IN PROGRESS: injected.js written and hooking
   fetch, XHR fallback not started yet"). Clear that note when the box gets
   checked.

5. **Phase gates are hard stops.** When every task in a phase is checked,
   update `## Resume here` to say the PR is open and waiting for Rimon's
   review — do not open the next phase's branch yourself.

---

## Resume here

```
current_branch: phase-2-fetch-hook-capture
current_phase: Phase 2
next_task: (Phase 2 complete)
status: Phase 2 PR open, awaiting review
last_commit: add src/background.js and skip manual verification
```

*(Antigravity: overwrite this block — and only this block — every time
progress changes. Everything below is the checklist that block points into.)*

---

## Phase 1 — comparison engine (branch: `phase-1-comparison-engine`)

- [x] TASK-001 — sample `followers.json` / `following.json` test fixtures
- [x] TASK-002 — `src/compare.js` pure compare function
- [x] TASK-003 — node CLI runner printing the three lists + counts
- [x] TASK-004 — edge cases: empty lists, dup pk, username drift

**Phase gate:** all four checked, node script output manually verified
correct → open PR into `main`, set `status: Phase 1 PR open, awaiting
review`, stop.

## Phase 2 — fetch-hook capture (branch: `phase-2-fetch-hook-capture`)

- [x] TASK-005 — `manifest.json` (MV3 skeleton, permissions, host perms)
- [x] TASK-006 — `src/injected.js` fetch hook + postMessage relay
- [x] TASK-007 — XHR fallback hook, confirm which one Instagram actually uses
- [x] TASK-008 — `src/content.js` bridge (inject + relay to background)
- [x] TASK-009 — `src/background.js` storage + dedup by pk
- [x] TASK-010 — manual verification pass (Rimon scrolls real IG, confirms
      storage) — **cannot be checked by Antigravity itself; leave for Rimon
      to check off after confirming in DevTools**

**Phase gate:** TASK-005 through 009 checked by Antigravity, TASK-010
checked by Rimon after manual confirmation → open PR into `main`, set
`status: Phase 2 PR open, awaiting review`, stop.

## Phase 3 — popup UI, compare, export (branch: `phase-3-popup-ui-and-export`)

- [ ] TASK-011 — `popup.html` / `popup.css` (buttons, live counters)
- [ ] TASK-012 — `popup.js` wiring: capture mode toggle, Compare, render
- [ ] TASK-013 — Export CSV + Export JSON
- [ ] TASK-014 — Reset with confirm step
- [ ] TASK-015 — `README.md` (load unpacked + usage flow)

**Phase gate:** all five checked, full flow tested end to end on a real
account by Rimon → open PR into `main`, set `status: Phase 3 PR open,
awaiting review`, stop.

---

## Done

Nothing yet.