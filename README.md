# ⛵ Sailor — MVP Prototype & Build Spec

Interactive product demo of **Sailor**, an AI WhatsApp CRM for real estate agents (public brand: [meethadi.com](https://meethadi.com)). Built as an engineering reference: the prototype *is* the spec.

## View it

**Live demo:** open the GitHub Pages URL for this repo — no build step, no install.

Run locally:

```bash
node server.js   # → http://localhost:4173
```

or just open `index.html` in a browser.

## What's inside

Three modes (switcher in the top bar):

| Mode | Contents |
|---|---|
| **Prototype** | Clickable phone app covering all 10 screens (S0–S9) across the 3 MVP phases, with a live engineer-notes panel per screen: APIs, data, AI pipeline, edge cases |
| **User Flow** | 16-node flow map of every screen and system event, color-coded by phase — click a node to jump into that screen |
| **Build Spec** | Full engineering doc: architecture, data model, API surface, AI pipeline, guardrails, acceptance criteria per phase |

Every UI element carries an `F1`–`F10` tag mapping it to the source feature spec (`Sailor_MVP_Phases.pdf`):

- 🟢 **Phase 1 — ship immediately:** lead buckets (F1), AI summaries (F2), next actions (F3), AI replies (F4), daily reports (F5), auto follow-ups (F6a–c)
- 🟡 **Phase 2 — bots:** 7 pre-built bots + no-code builder (F7a–g)
- 🟣 **Phase 3 — scale:** lead scoring (F8), templates (F9a), broadcasting (F10)

## Stack

Zero-dependency static HTML/CSS/JS. Design tokens lifted from meethadi.com (Geist, `#006edb` primary, `#23ba7d` accent, 12px radius).

- `index.html` — shell + three mode views
- `styles.css` — design system & all components
- `data.js` — demo leads, engineer notes, flow map, build spec
- `app.js` — render engine & interactions
- `server.js` — optional local static server
