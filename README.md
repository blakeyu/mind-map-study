# Chemistry 11 Mind Map Study Tool (BC Curriculum)

An interactive, deployable study tool for BC Chemistry 11 students featuring a **visual mind map graph**, **topic list**, and **active recall practice** — all in one responsive web app.

Select **中文** in the header for Simplified Chinese or **English** to switch back. Both languages share your progress on this browser.

点击页面顶部的 **中文** 切换到简体中文，点击 **English** 切回英文。思维导图、主题列表和回忆练习涵盖 8 个单元、15 个主题和 46 个知识点。浏览器会记住语言选择，两种语言共用学习进度。

## ✨ Features

| View | Purpose |
|------|---------|
| **🧠 Mind Map** | Interactive zoomable/panable graph showing all 8 units, 15 topics, 46 key points spatially. Select a unit to explore key points or a topic to practice. Hide labels to test your memory. |
| **📋 Topics List** | Traditional expandable sidebar navigation. Browse topics → view key points → read full explanations. |
| **🎯 Recall Mode** | Active recall practice: key points masked → reveal → rate "Knew it" / "Needs review". Tracks mastery per key point. |

### Learning Science Built In
- **Active recall** — Research shows self-testing > re-reading
- **Spatial memory** — Mind map layout leverages visual-spatial encoding
- **Progress tracking** — localStorage persistence across sessions
- **Spaced repetition ready** — "Needs review" items flagged for review

## 🚀 Quick Start (Local)

```bash
cd mind-map-study
npm install          # one-time setup
npm run dev          # starts http://localhost:3000
```

## 🌐 Deploy (Any Static Host)

| Platform | Steps |
|----------|-------|
| **Netlify (drag-drop)** | Drag folder to [netlify.com/drop](https://app.netlify.com/drop) |
| **Netlify (git)** | Push to GitHub → connect repo at netlify.com |
| **Vercel** | `npx vercel` |
| **GitHub Pages** | Settings → Pages → Source: `main` / `/root` |
| **Firebase/Cloudflare/S3** | Upload all 6 files |

No build step required — pure static files (HTML/CSS/JS).

## 📁 Project Structure

```
mind-map-study/
├── index.html      # Single-page app with 3 tab panels
├── styles.css      # Complete styling (CSS custom properties, light/dark)
├── app.js          # Data, state, tabs and recall engine
├── i18n.js         # Language selection and localized UI helpers
├── course-zh.js    # Simplified Chinese course text keyed by course IDs
├── map.js          # Interactive map and diagram layout
├── package.json    # Dev only: `serve` for local dev
├── netlify.toml    # Netlify headers, caching, security
└── README.md       # This file
```

## 📚 Curriculum Coverage (46 Key Points)

| Unit | Topics | Key Points |
|------|--------|------------|
| Matter & Atomic Structure | 2 | 9 |
| Periodic Table & Bonding | 2 | 7 |
| The Mole & Stoichiometry | 2 | 7 |
| Solutions & Solubility | 2 | 5 |
| Gases & Gas Laws | 1 | 4 |
| Chemical Reactions & Energy | 2 | 7 |
| Organic Chemistry Intro | 2 | 6 |
| Acids, Bases & Equilibrium | 2 | 3 |
| **Total** | **15** | **46** |

> ⚠️ **Disclaimer**: Content sourced from public BC course outlines. Needs chemistry teacher review against official curriculum before classroom use.

## 🛠 Customization

### Edit Content
Modify `COURSE_DATA` in `app.js`:
```js
{
  branches: [
    {
      id: "unique-id",
      title: "Unit Name",
      icon: "🔬",
      topics: [
        { id: "topic-id", title: "Topic", keyPoints: [
          { id: "kp1", title: "Key Point", answer: "Full explanation..." }
        ]}
      ]
    }
  ]
}
```

### Theming
Adjust CSS custom properties in `styles.css`:
```css
:root {
  --accent: #your-brand-color;
  --bg-primary: #your-bg;
  /* ...etc */
}
```

## 🧪 Tech Stack

- **Vanilla ES Modules** — No framework, no build, < 50KB gzipped
- **SVG-based graph** — Stable layout, zoom/pan, recall markers on topics and key points
- **localStorage** — Progress persists offline, no backend needed
- **CSS Custom Properties** — Light/dark auto-switch, easy theming
- **Accessible** — ARIA, keyboard nav, reduced motion, focus management

## 📄 License

MIT — Free for educational use.

---

**Built for BC students** • Active recall + spatial memory = better retention