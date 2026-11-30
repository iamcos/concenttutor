# Consent Tutor — V40

One file. One name block. One People engine. One picker.

Live: https://iamcos.github.io/concenttutor/index.html
Repo: iamcos/concenttutor
File: index.html only. Delete telegram.html — it is no longer needed.

## What it is
Consent Tutor is a practice space for consent, boundaries, autonomy, coercive control, and repair.
You play small, ordinary scenes — kitchen, door, walk, plans — and you choose a line or a small action.
You see what happens next.

Here, No has no price: no guilt, no score loss, no punishment.

This is education, not therapy, not diagnosis, not legal advice, not crisis help, not emergency help.
Pause anytime. Quick Exit is a decoy: it does not guarantee protection.

## How to run it
- Browser: open index.html, or open the GitHub Pages URL. Works offline after first load.
- Telegram: open the same index.html / same URL inside Telegram. The file auto-detects Telegram.WebApp (or ?tg=1) and activates Telegram mode. No manual flip, no second file, no bot token, no server, no analytics, no data sent.
- Mobile: ordinary mobile browser. No install.

## What is in V40
- Stories: 25 stories. Flagship: Clara & Julian — Shared Apartment, Fri 19:00 to Tue 20:00, 22 scenes, two perspectives, shared timeline, shared relationship state.
  Other stories: multi-day Fri–Tue, 16 scenes each, same system.
- Story system: two perspectives, micro-actions, persistent consequences, patterns, multiple endings.
- Opening: one hero only. One big gradient “Consent Tutor” + “No has no price”. The duplicate hero (JS-inserted second copy) was removed in V40. Hero is now static HTML, plus a guard that deletes any duplicate hero if it ever appears.
- Choice system: choice type is NOT on the answer. After first tap, a tiny inline picker appears under that line with exactly 2 options (actual + one close neighbour). No “None fits”.
  Feedback is tiny, then a bigger explanation lives in People / Theory.
- Stats: no stats preview before commit. Stats only after commit, in the folded People & Dynamics bar above choices.
  People bar: thin when closed, in-flow when open, not an overlay.
- People & Dynamics: ONE engine (V36). Reads CT_getState() + state.stats. Old V32/V33/V35 People renderers removed.
- Type picker: ONE engine (V37). Inline under tapped phrase, 2 options only. Old learnPanel picker is hidden.
- Pattern detail: ONE function (V14 renderPatternDetail). Full-width row after tapped chip. V11 patBlock + V13 placePat removed (left as no-op stubs).
- Principles: single-source object window.PRINCIPLES_SINGLE_SOURCE, in More only. No gate, no modal, no 7th nav button, no duplication in 3 places. Links to Library and Scenarios.
- Languages: EN / RU switch next to Consent Tutor title. One language at a time. No EN/RU slash strings. All Russian choices in Cyrillic, no translit. Russian and English both lively, not literal translation.
- Design: inline SVG Lucide-style icons, stroke 1.5, currentColor, 24 grid. No Unicode emoji. Symbolic buttons for menu, settings, restart, undo, eye/switch role, close, help. EN/RU switch next to title. More unpacked.
- Sensory Writing Blueprint: default baseline for stories and messages. Immersive body, explanations in popups, not main text. Dialogue needs other voice first. No “5–10 minutes” references.
- Safety: offline by default. No fetch on boot. No personal data sent. Nothing leaves this browser unless you export it.

## File map — one file
- index.html — the whole app. HTML + CSS + JS + stories + theory + Principles.
  - CT_NEW_STORY — Clara & Julian flagship (JSON schema v1)
  - STORIES — other stories array
  - window.PRINCIPLES_SINGLE_SOURCE — Principles, single source
  - V36 People engine (#v36People)
  - V37 Picker engine (#v37Picker)
  - V14 renderPatternDetail — pattern detail, single source
- No telegram.html, no telegram-adapter.js needed for V40 (adapter code is inside index.html, guarded).

## Refactoring — V38 → V40
Personality: Surgical Refactorer. One canonical, delete don't hide, no behaviour change, comments 1 line, history lives in docs not code.
- V38: removed V33 + V35 People duplicates (~27,600 chars), trimmed history comments, removed V35 style.
- V39: removed patBlock + placePat (pattern detail 3 → 1), removed _r13 wrapper, deduped .v20-picker CSS, single file auto-detect Telegram.
- V40: merged two “Consent Tutor” hero blocks into one static hero + dedup guard.
- Still open (intentionally not deleted yet): scoped T()/isRu() helpers (different IIFE scopes), render wrappers _r3.._r29 (legacy render still chains them), .v20-picker CSS remnants in larger style blocks.

## How to update the live site
1. Download index.html (V40) from here.
2. In GitHub repo iamcos/concenttutor: upload / replace index.html. Delete telegram.html if it is still there.
3. Wait for Pages to deploy. Hard-refresh the live URL.
4. Check: header says V40, Opening shows ONE “Consent Tutor”, tap a phrase → 2-option picker under line, Step back + Exhale → People moves.

## How to add a new story
See IMPORT-GUIDE.txt + PROMPT-STORY-GENERATION.txt in this folder.
Short version: generate story JSON with the Prompt file → validate → convert to app roles/nodes → replace-by-id with exact-match JSON block → test in browser → upload index.html.

## Credits / Licence
Built in conversation, slow, careful, stateful teaching, not score chasing.
Points are a teaching toy, not a ledger. In real life, do not keep score on a partner.
