# CricCoach website

The public marketing site for CricCoach, an iPhone app that helps cricketers bat better than yesterday: film a shot, see what went well and the one thing to work on, follow your progress over time, and share it with your coach. It is one static page in a friendly, warm style, and every section has its own centred layout (no picture cards that swap sides). Sections: hero (still, nothing moves), how it helps (four steps in a row), progress (deep green band), with your coach, what CricCoach looks at (the eight moments, kept small), filming tips, plans, FAQ, closing card and footer. Earlier designs are kept as git tags v1-3d-site, v2-panels-site, v3-bold-bento, v4-motion-lab and v5-app-style.

Earlier versions are kept in git: the 3D site in the branch `backup/3d-site` and the tag `v1-3d-site`.

## Stack

Next.js 16 (App Router), React 19 and TypeScript, prerendered as static content and ready for Vercel. No other dependencies. The font is Geist, loaded with `next/font/google`. The browser scripts are the navigation, the fade-in as sections arrive, and the story animations (how it works, moment picker, coach video). The hero is still: the batter picture with the app phone in front and the 1 / 8 / 1–5 facts, with no animation. Animations run only while on screen and stop for visitors who ask their device for less motion; the coach note loop and session rows are CSS only.

## Run it

Needs Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build, also type-checks
npm start          # serves the build on http://localhost:3000
npm run lint
```

## Where things are

| File | What it holds |
| --- | --- |
| `src/content/site.ts` | All facts and repeated copy: links, the eight moments and their sample scores and tips, filming tips, plans, billing line, FAQ |
| `src/app/page.tsx` | The sections in order, with each section's headline and text |
| `src/app/globals.css` | The design system (colours and type at the top) and every section's layout |
| `src/app/layout.tsx` | Font, page title, description, Open Graph and Twitter details |
| `src/app/icon.svg`, `opengraph-image.tsx`, `twitter-image.tsx` | Favicon and the images shown when the site is shared |
| `src/components/Logo.tsx` | The temporary CricCoach logo (mark and wordmark). Replace this one file to change the brand everywhere |
| `src/components/Navbar.tsx` | Sticky navigation and the mobile menu |
| `src/components/Figure.tsx` | The batter figure in eight poses, with body lines |
| `src/components/devices.tsx` | iPhone frame, browser frame and the "Sample" tag |
| `src/components/screens.tsx` | The app screens recreated in HTML: analysis, moment detail, record, gallery, progress, coach notes, coach website |
| `src/components/motion.tsx` | Shared motion: on-screen check, reduced-motion check, the animated batting swing |
| `src/components/FilmingDiagram.tsx` | The camera position diagram |
| `public/batter.png` | The batter silhouette from the app |

## Real screenshots and photos

The phones show recreated screens. To use a real screenshot, put it in `public/` and pass it to the frame instead of a screen component:

```tsx
<IPhone label="The CricCoach results screen" width={290}><img className="shot-img" src="/results.png" alt="" /></IPhone>
```

The site has no photographs yet, because there are none the company owns or has licensed. The hero scene (`.scene` in `page.tsx`) is the place for a real batting photo when there is one.

## Content rules

- Every score, chart, note and session on screen is sample data and carries a "Sample" tag or caption.
- No reviews, ratings, user counts, endorsements, accuracy or improvement claims, launch dates or analysis times.
- The store badges and plan buttons say "Coming soon to the App Store" and are not links until the app is live.
- Prices, video limits and FAQ answers must match the App Store listing and the app.
- The filming tips must match the app's camera guide word for word. Do not use camera-angle words such as "side-on" or "front-on" anywhere.
- The app is for cricketers of all ages; players under 13 need a parent or guardian to set up the account.
