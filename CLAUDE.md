# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

AI Resume Builder (AI简历生成器) — a single-page resume builder with real-time preview, multi-template switching, and one-click PDF export. Built with vanilla HTML/CSS/JS, zero framework dependencies.

## Development

Open `index.html` directly in a browser to preview. No server or build tool required. To preview with live reload:

```bash
npx serve .
# or
python -m http.server 8080
```

## Architecture

```
index.html              — Main entry; top nav + left form panel + right preview panel
css/
  variables.css         — CSS custom properties (design tokens)
  main.css              — Reset, base, layout, components, print styles
  templates.css         — 3 resume template styles (minimal/business/creative)
js/
  store.js              — Global state store (observable pattern); single source of truth
  app.js                — Entry point; wires up modules, step nav, export, keyboard shortcuts
  utils/
    dom.js              — DOM helpers ($, $$, el, empty, on, delegate, trigger)
    validators.js       — Form validation functions
    storage.js          — localStorage persistence wrappers
    pdf.js              — PDF/PNG export via html2canvas + jsPDF (with print fallback)
  components/
    stepper.js          — Step indicator (5 steps)
    toast.js            — Toast notifications
    auto-save.js        — Auto-save with 800ms debounce
    form-renderer.js    — Dynamic form section loader; section registry
    preview-renderer.js — Live preview renderer (updates on store change via rAF)
    template-picker.js  — Template switcher buttons
  sections/
    personal-info.js    — Step 0: name, title, email, phone, location, website, summary
    education.js        — Step 1: multi-entry education (school, degree, major, dates)
    work-experience.js  — Step 2: multi-entry work (company, title, dates, description bullets)
    projects.js         — Step 3: multi-entry projects (name, tech stack, description, link)
    skills.js           — Step 4: tag-input skills
  templates/
    registry.js         — Template registry (register/get/getAll/getCurrent)
    minimal.js          — "简约": centered, lots of whitespace, thin borders
    business.js         — "商务": left-aligned, navy headers, structured layout
    creative.js         — "文艺": two-column dark sidebar + white main
```

## Data Flow

```
[Form Input] → store.set() → store.notify('change')
                               ├── preview-renderer: rAF throttled re-render
                               ├── auto-save: debounced localStorage write
                               └── section listeners: sync form fields
[Template Switch] → store.setTemplate() → notify('templateChange')
                     ├── preview-renderer: full re-render with transition
                     └── template-picker: update active button
```

## Key Design Decisions

- **Content/Template decoupled**: Form data stored in `store.resume`, templates are pure render functions. Switching templates never loses data.
- **No framework**: All JS uses `window.RB` namespace; scripts loaded in dependency order via `<script>` tags.
- **Auto-save**: Every form change triggers an 800ms debounced save to localStorage. Restored on next visit.
- **PDF export**: Uses html2canvas to capture the preview DOM, then jsPDF to generate A4 PDF (multi-page aware). Falls back to `window.print()` if libs unavailable.
- **Mobile**: Single breakpoint at 860px. Edit/Preview switch via bottom tab bar. Full-width on small screens.
- **No external icon library**: Inline emoji/text icons — zero icon requests.
