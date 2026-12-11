# CricCoach website

The public marketing site for CricCoach. One page: a dark opening with three of the app's screens, then a light page with how it works, a grid of features, plans, questions and a closing call. It shows the app's main screens: the result of one shot, the eight moments, progress and coach notes.

The earlier 3D version of the site is kept in the branch `backup/3d-site` and the tag `v1-3d-site`.

## Stack

Next.js 16 (App Router), React 19 and TypeScript. The page is plain HTML and CSS, prerendered as static content. The only browser script fades sections in as they scroll into view. The font is Inter, loaded with `next/font/google`.

## Run it

Needs Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, reloads as you edit
```

Production build:

```bash
npm run build
npm start          # serves the built site on http://localhost:3000
npm run lint
```

## Files

| File | What it holds |
| --- | --- |
| `src/app/page.tsx` | All page text: navigation, hero, how it works, features, filming tips, plans, questions, footer, and the links to support, privacy and terms |
| `src/app/globals.css` | All styling. Colours are at the top in `:root` and match the app's own palette |
| `src/app/layout.tsx` | Font, page title, description and icon |
| `src/components/Screens.tsx` | The app screens drawn in HTML inside a phone frame, and the frame itself |
| `src/components/Reveal.tsx` | The fade-in as sections scroll into view; off when the visitor asks for reduced motion |
| `public/hero.jpg` | The batter illustration from the app |
| `public/batter.png` | The batter silhouette from the app, drawn with body lines in the phone screens. Joint positions are in `J` in `Screens.tsx` |
| `public/app-icon.png`, `public/favicon.png` | The app icon |

## Replacing a drawn screen with a real screenshot

The phones show HTML copies of the app screens. They use the app's own wording and sample numbers. To use a real screenshot instead, put the image in `public/` and swap the screen inside its `Phone` in `src/app/page.tsx`:

```tsx
<Phone label="The CricCoach result screen"><img src="/result.png" alt="" className="screen" /></Phone>
```

Screenshots should be 1179 × 2556 pixels or another iPhone portrait size.

## Content rules

- All scores, trends and coach notes on the screens are sample data. Each phone has a "Sample" caption under it; keep those captions.
- Plan prices and video limits must match the App Store listing: Free 3, Basic $4.99 for 10, Pro $9.99 for 30 videos a month.
- The filming tips follow the app's camera guide (`filmingTips.ts` in the app). They do not use the words "side-on" or "front-on", because coaches read them in opposite ways.
- The app is for cricketers of all ages. Players under 13 have a parent or guardian set up the account.
- The app is not live yet, so the store badges say "Coming soon to the App Store". Swap in the real App Store link when the app is approved.
- No reviews, ratings or testimonials until real ones exist.
