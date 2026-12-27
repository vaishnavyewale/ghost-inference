# Nexus Forge

Vaishnav Yewale’s [personal engineering portfolio](https://nexusforge-dev.vercel.app/). The homepage introduces my applied AI and machine learning work. The [ML Data Doctor case study](https://nexusforge-dev.vercel.app/projects/ml-data-doctor) covers the data workflow, system design and release checks.

## Local development

Use Node.js 24 and npm. Run these commands in PowerShell from the repository root on a fresh checkout.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:3000 and stop the server with Ctrl+C. No environment variables, credentials or external services are required. Use the installed Next.js guides under `node_modules/next/dist/docs/` before editing framework code.

## Production verification

Stop the development server before building.

```powershell
npm.cmd run lint
.\node_modules\.bin\tsc.cmd --noEmit
npm.cmd run build
npm.cmd start
```

Review the production build with a keyboard and a phone-sized viewport. Check both themes, menu focus and Escape, anchor history, project links, architecture controls, screenshot links, reduced motion and the WebGL fallback. Inspect the console and run Lighthouse against the local server. There is no repository test script.

## Structure and content

- Next.js App Router, TypeScript, React, Tailwind CSS and custom CSS. Geist Sans and Mono are bundled locally. Lucide supplies interface icons.
- `app/layout.tsx` owns fonts, metadata defaults, theme initialization, the monogram and footer. `app/header.tsx` handles navigation and saves the theme in local storage. Dark is the default. Edit both token sets at the top of `app/globals.css`.
- `app/content.ts` holds public links, project data, expertise and the current site origin. `app/page.tsx` renders the homepage and first-person introduction. Update details at their source and verify all claims before publishing.
- Add an in-progress entry to `projects`. For a released case study, add a typed `Study` to `studies` with a unique slug, public screenshots, descriptions, links, workflow, decisions and release metrics. Match every architecture flow label to a node description. Keep the flagship first. Review the release-specific prose in `app/projects/[slug]/page.tsx` for different project types. Static paths and the sitemap follow the data.
- `app/actions.tsx` shares project actions. `app/architecture.tsx` renders directional paths and selectable nodes. The two public sample screenshots in `public/` come from [ML Data Doctor v1.0.0](https://github.com/vaishnavyewale/ML-Data-Doctor/tree/v1.0.0/docs/screenshots). Demo scores are precomputed. Uploads and training require the local ML Data Doctor application.
- `app/hero-art.tsx` delays loading Three.js, handles reduced motion and falls back to `public/network.webp` or `public/network-small.webp`. Narrow and touch devices start with a play control. `app/network.ts` pairs brain and NF particle positions. `app/renderer.ts` handles the 26-second morph cycle, shaders, frame pacing, visibility and disposal. Refresh the static artwork after changing the geometry.
- `next.config.ts` defines security headers and scopes Turbopack to this checkout. The portfolio has no tracking scripts or contact backend.

## Deployment

The canonical origin is https://nexusforge-dev.vercel.app. The original https://ghost-inference.vercel.app address remains on the same project. Update `origin` in `app/content.ts` when changing the canonical host. Check both page URLs, the sitemap, robots and social images.

The existing Vercel project tracks this repository. Inspect the feature branch preview before merging into `main` for production. Keep the last working deployment available for rollback.

## Limitations

Automated browser checks cover Chromium. Test Safari, Firefox, screen readers and physical devices separately. Lab performance varies by device and WebGL support. The static fallback preserves content when animation is unavailable. Public LinkedIn access may require sign-in.
