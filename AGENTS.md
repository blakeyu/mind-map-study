# AGENTS.md — Grade 11 Science Mind Map Study Tool

> **Purpose**: Context for AI agents working on this project. Read this first.

---

## Project Overview

**What**: Interactive study tool for BC Chemistry 11 and Physics 11 students
**Stack**: Vanilla HTML/CSS/JS (ES modules), no build step, static hosting  
**Views**: Mind Map Graph · Topics List · Recall Mode (active recall)  
**Data**: Chemistry: 8 units → 15 topics → 46 points. Physics: 8 units → 16 topics → 54 points.
**Progress**: Separate localStorage keys (`chem11-progress`, `physics11-progress`); shared `chem11-language` preference.

---

## Quick Commands

```bash
cd /Users/blakeyu/gitworkspace/ai-test/mind-map-study

# Local development
npm run dev          # → http://localhost:3000

# Deploy (pick one)
# Netlify: drag folder to netlify.com/drop
# Vercel:  npx vercel
# GitHub Pages: enable in repo settings
```

---

## Key Files

| File | Purpose |
|------|---------|
| `index.html` | Single-page app with 3 tab panels (graph/list/recall) |
| `styles.css` | Complete styling: CSS custom properties, light/dark, responsive, SVG graph styles |
| `app.js` | `COURSE_DATA`, tabs, topics list, shared practice dialog, progress persistence |
| `physics.js` | Bilingual Physics 11 data. `?course=physics` selects Physics; otherwise `app.js` defaults to Chemistry. |
| `i18n.js` | English / Simplified Chinese switch, `chem11-language` preference, `data-zh` text, `data-zh-label` and `data-zh-title` attributes |
| `course-zh.js` | Simplified Chinese titles and explanations keyed by the original IDs |
| `map.js` | Responsive tree layout, SVG connections, masking, pan/zoom and status markers |
| `package.json` | Dev dependency only: `serve` for local server |
| `netlify.toml` | Netlify headers, caching, security config |
| `README.md` | User-facing docs |
| `.claude/memory/project-mind-map-study.md` | Project memory for session continuity |

---

## Architecture

### Data Flow
```
COURSE_DATA (app.js) → renderSidebar() / createMap() → user interaction → state.progress → localStorage
```

### State Object (`app.js`)
```js
state = {
  currentBranch: null,
  currentTopic: null,
  currentKeyPoint: null,
  progress: {} // { kpId: 'known'|'unknown' }
}
```

### Progress Schema
```js
// localStorage: 'chem11-progress'
{
  "kp1": "known",
  "kp5": "unknown",
  // ... up to 46 keys
}
```

---

## Views & Components

### 1. Mind Map Graph (`#panel-graph`)
- Fixed layout with SVG links and native buttons; compact vertical tree on narrow screens.
- Select a unit to focus its topics and key points. Select a topic, key point, or central node for practice.
- Hide labels and reveal them individually. Leaf markers show saved recall status.
- Drag to pan; toolbar or +/−/0 to zoom/reset. Escape returns to overview.

### 2. Topics List (`#panel-list`)
- Expand units, browse topic cards, and open full explanations.

### 3. Recall Mode (`#panel-recall`)
- Pick a topic or shuffle all points. The shared `#practice` dialog shows one prompt at a time.
- Reveal, rate, and retry missed points. `updateProgress()` refreshes all three views.

---

## CSS Custom Properties (Theming)

All colors/spacing in `:root` — override for branding:

```css
:root {
  --accent: #2563eb;        /* Primary brand color */
  --accent-light: #dbeafe;  /* Primary 10% */
  --success: #059669;       /* Known/correct */
  --danger: #dc2626;        /* Unknown/error */
  --bg-primary: #f8f9fb;    /* Page background */
  --bg-secondary: #fff;     /* Card/sidebar background */
  --text-primary: #1a1a2e;  /* Headings */
  --text-secondary: #4a4a6a;/* Body text */
  --radius-md: 10px;        /* Card radius */
  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);
}
```

Dark mode auto-switches via `@media (prefers-color-scheme: dark)`.

---

## Adding/Editing Content

Edit Physics via `unit`, `topic` and `point` in `physics.js`. For Chemistry, edit `chemistry` in `app.js`:

```js
const chemistry = {
  branches: [
    {
      id: "unique-branch-id",
      title: "Unit Name",
      icon: "🔬",           // emoji or text
      topics: [
        {
          id: "unique-topic-id",
          title: "Topic Title",
          keyPoints: [
            { id: "kp1", title: "Key Point Title", answer: "Full explanation..." }
          ]
        }
      ]
    }
  ]
};
```

**Rules**:
- `id` fields must be unique across entire dataset
- Update `course-zh.js` for Chemistry. Physics entries store `zh` and `answerZh` inline. Both languages share the selected course’s progress.
- `keyPoints.id` used as localStorage keys — don't change after deployment
- Answers support plain text + newlines (rendered as `white-space: pre-wrap`)

---

## Common Tasks

### Add a New Unit
1. Add branch object to `COURSE_DATA.branches`
2. Run `npm run dev` → verify graph renders
3. Check progress ring counts update

### Modify a Key Point Answer
1. Find `keyPoints` array in `app.js`
2. Edit `answer` string
3. No cache invalidation needed (static content)

### Reset All Progress (dev)
```js
// In browser console:
localStorage.removeItem('chem11-progress')
location.reload()
```

### Export Progress (for backup feature)
```js
// In browser console:
console.log(JSON.stringify(JSON.parse(localStorage.getItem('chem11-progress')), null, 2))
```

---

## Testing Checklist

Before deploying, verify:

- [ ] Switch courses, check counts and confirm resetting one course preserves the other
- [ ] Graph loads, nodes clickable, zoom/pan works
- [ ] Sidebar expands/collapses, topics navigate to content
- [ ] Recall mode: mask → reveal → rate → progress updates
- [ ] Progress persists after reload (localStorage)
- [ ] Dark mode works (toggle OS theme)
- [ ] Mobile: sidebar stacks, graph zoom works touch
- [ ] Keyboard: Tab navigation, Escape to go back, Enter on buttons
- [ ] No console errors

---

## Deployment Notes

- **No build step** — `netlify.toml` publishes `.` (root)
- **SPA fallback** configured but not needed (no client routing)
- **Cache headers**: HTML no-cache, assets 1yr immutable
- **Security headers**: X-Frame-Options, CSP-ready
- **Works on**: Netlify, Vercel, GitHub Pages, Cloudflare Pages, Firebase, S3+CloudFront

---

## Known Issues / TODOs

| Issue | Priority |
|-------|----------|
| No spaced repetition scheduler | High (v2) |
| No export/import progress UI | Medium |
| Teacher review flags on content | Low |

---

## Agent Conventions

- **Read `app.js` first** — course data and app logic live here; graph interaction lives in `map.js`
- **CSS is self-contained** — no external dependencies
- **No TypeScript** — vanilla JS with JSDoc comments where helpful
- **ES modules** — `type="module"` on script tag
- **localStorage keys**: `chem11-progress` and `physics11-progress` (do not change)
- **Accessibility**: All interactive elements have ARIA labels, focus styles, keyboard support

---

## Contact / Context

- **Curriculum**: BC Chemistry 11 and Physics 11 (public outlines)
- **Disclaimer**: Content needs teacher review before classroom use
- **License**: MIT — free for educational use

---

*Generated for agent continuity. Update this file when architecture changes.*