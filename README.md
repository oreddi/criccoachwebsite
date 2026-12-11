# CricCoach website

The public marketing site for CricCoach, an iPhone app that gives cricket batting feedback from one video. It is one static page of full-screen panels, each with a picture card on one side and a list on the other: hero, how it works, batting analysis (the eight moments, tap one to see it in the phone), your journey, coach connection, filming guide, pricing, FAQ, then a get-started card and the footer. Each topic appears once.

Earlier versions are kept in git: the 3D site in the branch `backup/3d-site` and the tag `v1-3d-site`.

## Stack

Next.js 16 (App Router), React 19 and TypeScript, prerendered as static content and ready for Vercel. No other dependencies. The font is Geist, loaded with `next/font/google`. The browser scripts are the navigation, the fade-in as sections arrive, and the story animations (hero demo, how it works, moment picker, coach video). Animations run only while on screen and stop for visitors who ask their device for less motion; the coach note loop and session rows are CSS only.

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
| `src/components/MomentStudio.tsx` | Eight moment cards beside one phone; the selected moment shows in the phone; plays through the moments by itself until tapped |
| `src/components/HowStory.tsx` | How it works: the phone films a swing, checks it, shows the scores, then the gallery path; the matching step lights up |
| `src/components/HeroDemo.tsx` | The hero: a shot plays in slow motion, stops at each of the eight moments with its sample score and tip, then shows the result; the three steps on the left light up in step, and each timeline dot can be tapped |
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
