# Chemistry 11 & Physics 11 Mind Maps (BC Curriculum)

An interactive, deployable study tool for BC Chemistry 11 and Physics 11 students featuring a **visual mind map graph**, **topic list**, and **active recall practice** — all in one responsive web app.

Use the course selector to switch between **Chemistry 11** (8 units, 15 topics, 46 points) and **Physics 11** (8 units, 16 topics, 54 points). Bookmark `?course=physics` to open Physics directly. Progress and reset are separate for each course.

Select **中文** in the header for Simplified Chinese or **English** to switch back. Both languages share your progress on this browser.

点击页面顶部的 **中文** 切换到简体中文，点击 **English** 切回英文。通过课程菜单选择十一年级化学（15 个主题、46 个知识点）或十一年级物理（16 个主题、54 个知识点）。两门课的学习进度分别保存，重置时互不影响。浏览器会记住语言选择，两种语言共用学习进度。

## ✨ Features

| View | Purpose |
|------|---------|
| **🧠 Mind Map** | Interactive zoomable/panable graph showing the selected course’s units, topics and key points. Select a unit to explore key points or a topic to practice. Hide labels to test your memory. |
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
| **Firebase/Cloudflare/S3** | Upload index.html, styles.css and all JS modules |

No build step required — pure static files (HTML/CSS/JS).

## 📁 Project Structure

```
mind-map-study/
├── index.html      # Single-page app with 3 tab panels
├── styles.css      # Complete styling (CSS custom properties, light/dark)
├── app.js          # Data, state, tabs and recall engine
├── i18n.js         # Language selection and localized UI helpers
├── course-zh.js    # Simplified Chinese chemistry text keyed by ID
├── physics.js      # Bilingual Physics 11 data
├── map.js          # Interactive map and diagram layout
├── package.json    # Dev only: `serve` for local dev
├── netlify.toml    # Netlify headers, caching, security
└── README.md       # This file
```

## 📚 Chemistry 11 (46 Key Points)

| Unit | Topics | Key Points |
|------|--------|------------|
| Matter & Atomic Structure | 2 | 9 |
| Periodic Table & Bonding | 2 | 7 |
| The Mole & Stoichiometry | 2 | 6 |
| Solutions & Solubility | 2 | 5 |
| Gases & Gas Laws | 1 | 4 |
| Chemical Reactions & Energy | 2 | 6 |
| Organic Chemistry Intro | 2 | 6 |
| Acids, Bases & Equilibrium | 2 | 3 |
| **Total** | **15** | **46** |

## Physics 11 (54 Key Points)

The eight study units are Vectors & Graphs, Motion, Forces & Newton’s Laws, Forces in Systems, Work & Energy, Electric Circuits, Waves, and Sound & Resonance. Each has two topics. The organization is a study aid, not an official sequence.

References: [BC Physics 11 curriculum](https://curriculum.gov.bc.ca/curriculum/science/11/physics) and [Royal BC Museum: Indigenous Simple Machines](https://learning.royalbcmuseum.bc.ca/playlist/indigenous-simple-machines/).

> ⚠️ Both courses need teacher review against the official curriculum before classroom use.

## 🛠 Customization

### Edit Content
For Physics, edit the bilingual `unit`, `topic` and `point` entries in `physics.js`. Keep IDs stable so saved scores continue to work. For Chemistry, update `course-zh.js` alongside `chemistry` in `app.js`:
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

- **Vanilla ES Modules** — No framework or build step
- **SVG-based graph** — Stable layout, zoom/pan, recall markers on topics and key points
- **localStorage** — Progress persists offline, no backend needed
- **CSS Custom Properties** — Light/dark auto-switch, easy theming
- **Accessible** — ARIA, keyboard nav, reduced motion, focus management

## 📄 License

MIT — Free for educational use.

---

**Built for BC students** • Active recall + spatial memory = better retention