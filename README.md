![Vepati Teja · DRaX — Aspiring AI Engineer and Full-Stack Developer](readme-assets/intro.svg)

# Vepati Teja · DRaX

**Aspiring AI Engineer & Full-Stack Developer** · Vijayawada, India

**[Live Portfolio](https://tejavepati-cmd.github.io/portfolio/)** · [Résumé (PDF)](drax/public/Vepati-Teja.pdf) · [GitHub](https://github.com/tejavepati-cmd) · [LinkedIn](https://www.linkedin.com/in/teja-vepati-429366411/) · [Email](mailto:tejavepati@gmail.com)

I’m a computer science student interested in what a personal computer can do offline. My main project, **DRaX**, explores how to turn a spoken request into a desktop action while keeping voice processing on the user’s machine.

I’m open to internships, open-source contributions, and collaborations in AI, automation, and full-stack development.

## Selected work

![DRaX workflow from voice input through local AI to desktop action](readme-assets/voice.svg)

| Project | What I’m working on | Status |
| --- | --- | --- |
| **DRaX** | Connecting Whisper speech recognition to Qwen through Ollama and testing desktop actions in Electron. | In development |
| **DRaX Sky** | Making an AI agent’s plan visible so a user can follow each step of a task. | Experimental |
| **REST API applications** | Building endpoints that authenticate users, validate requests, and retrieve records from MongoDB or SQLite. | Practice projects |
| **AI engineering experiments** | Comparing local language models with rule-based automation to see which steps benefit from a model. | Exploratory |

The portfolio presents these projects as case studies. This repository contains the website source.

## Technical background

- **Languages** — Python, JavaScript, C, and C++
- **Web development** — React, HTML, CSS, Node.js, and Express.js
- **Databases** — MongoDB and SQLite
- **Currently learning** — AI engineering with local language models, retrieval-augmented generation (RAG), and AI agents

I’m pursuing a B.Tech in Computer Science and Engineering at **NRI Institute of Technology** after completing a diploma in Computer Engineering at **DVR & Dr. HS MIC College of Technology**. During six months of industrial training in smart meter manufacturing, I assembled meters, interfaced printed circuit boards, and operated an automated soldering robot.

## About the website

The portfolio uses **Next.js, React, TypeScript, and Tailwind CSS**. GSAP ScrollTrigger coordinates the scroll transitions, and Motion handles layout changes when filtering skills. Visitors can scan the project list or read one case study at a time in Story view. The site respects reduced-motion preferences.

### Run locally

For a quick preview, download the repository and open [index.html](index.html) in a browser. The standalone page includes its fonts, portrait, and résumé.

For development, use Node.js 24 and npm. From the repository root, run

```sh
cd drax
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No API keys or database setup are required.

### Edit and build

| File | Purpose |
| --- | --- |
| [content.ts](drax/app/content.ts) | Biography, projects, skills, education, and contact details |
| [page.tsx](drax/app/page.tsx) | Page sections, navigation, and case studies |
| [styles.css](drax/app/styles.css) | Typography, colors, and responsive layouts |
| [useSectionMotion.ts](drax/app/useSectionMotion.ts) | Scroll-triggered transitions |
| [CursorAccent.tsx](drax/app/CursorAccent.tsx) | Mouse trail and hover feedback |

From `drax/`, run both commands after editing the source.

```sh
npm run build
node bundle.cjs
```

The first command generates the static site in `drax/out/`. The second rebuilds the standalone `index.html` at the repository root. Commit the updated page alongside the source changes.

See the [deployment guide](drax/README.md#deployment) for hosting instructions. The [earlier Vite project](teja-portfolio/) is preserved separately.
