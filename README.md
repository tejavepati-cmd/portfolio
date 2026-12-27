# DRaX • Vepati Teja

The root `index.html` is a self-contained version of my portfolio. Open it in a browser or serve the repository root as a static site.

## Updating the portfolio

The current Next.js source lives in [drax](drax/README.md). Edit `drax/app/content.ts` to update projects, skills and contact details.

From the repository root, run the following commands with Node.js 24 and npm to regenerate `index.html`.

    cd drax
    npm ci
    npm run build
    node bundle.cjs

Commit the source changes and the rebuilt root page together. The earlier Vite project is preserved in `teja-portfolio/`.
