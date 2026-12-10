# CricCoach website

The public marketing site for CricCoach: a scroll-driven 3D page. A floodlit cricket ground fills the screen. As you scroll, the camera moves chapter by chapter while a batter plays one shot. The page shows the eight moments of the shot, a row of scored poses, a progress chart, then coach notes, plans, how it works and questions.

Nothing here is deployed yet.

## Stack

| Part | Used for |
| --- | --- |
| Next.js 16 (App Router), React 19, TypeScript | Page, fonts, build |
| three.js, @react-three/fiber, @react-three/drei | The 3D ground, players and chart |
| @react-three/postprocessing | Bloom, vignette and grain on the 3D |
| GSAP ScrollTrigger | Scroll position, the one source of truth for the camera and the shot |

Fonts are Barlow and Barlow Condensed, loaded with `next/font/google`.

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
| `src/app/page.tsx` | All page text: navigation, chapter index, the 8 chapters, questions, footer |
| `src/app/globals.css` | All styling; colours are at the top in `:root` |
| `src/app/layout.tsx` | Fonts, page title and description |
| `src/components/Experience.tsx` | The 3D canvas, scroll tracking (ScrollTrigger), drag to look around, loading screen |
| `src/components/ExperienceLoader.tsx` | Loads the 3D in the browser only |
| `src/components/Scene.tsx` | The stadium, players, ball, body lines, chart, camera and on-screen labels |
| `src/lib/shot.ts` | The shot: batter poses and timing, bowler run-up, ball path, fielders, the 8 moments, camera path |
| `src/lib/rig.ts` | Moves the model's skeleton to match the poses in `shot.ts` |
| `src/lib/cricketer.ts` | Turns the model into a cricketer: whites, body shape, helmet, pads, gloves, caps, bat and grip |
| `src/lib/materials.ts` | The glowing material used by the progress chart bars |
| `public/models/cricketer.glb` | The rigged human model every player is built from |

## Where to change things

| To change | Look in |
| --- | --- |
| Headings, plans, prices, questions | `src/app/page.tsx` |
| The 8 moments (name, sample score, words) | `MOM` in `src/lib/shot.ts` |
| The batter's key poses and timing | `S0`, `TR0`, `BL0`, `ST0`, `CT0`, `FT0` and `K` in `src/lib/shot.ts` |
| Camera position per chapter | `CAM0` in `src/lib/shot.ts` (first number is the chapter, 0 to 9) |
| Row of scored poses | `GP` and `GZ` in `src/lib/shot.ts` |
| Progress chart numbers | `WK` in `src/lib/shot.ts` |
| Fielder positions | `FIELD` in `src/lib/shot.ts` |
| Kit colours | `COL` and `PAL` in `src/lib/cricketer.ts` |
| Picture shift and zoom beside a text panel | `SHIFT` and `ZOOM` in `src/components/Scene.tsx` |
| Lights | the `Scene` component at the end of `src/components/Scene.tsx` |

## The player model must be replaced before launch

`public/models/cricketer.glb` is Mixamo's X Bot, copied from the three.js examples for development only. Before the site goes public, replace it with a model the company has the right to use. Either:

- download a character from mixamo.com with the company's Adobe account, or
- buy a rigged cricketer model (for example from CGTrader or TurboSquid).

The replacement must use a Mixamo-style skeleton (bones named `mixamorig:Hips`, `mixamorig:LeftArm` and so on). Keep the file name, or change `MODEL_URL` in `src/components/Scene.tsx`. The poses, gear and grip are fitted to the skeleton, so they carry over to the new model.

## Content rules

- Scores, the progress chart and the coach note are sample data. Each one is labelled as a sample on the page; keep those labels.
- Plan prices and video limits must match the App Store listing: Free 3, Basic $4.99 for 10, Pro $9.99 for 30 videos a month.
- The app is not live yet, so the store buttons say "Coming soon to the App Store". Swap in the real App Store link when the app is approved.
- Terms, privacy and support links point to the admin panel pages on Vercel.

## Notes

- The 3D runs only in the browser. Without WebGL the text still shows.
- On phones, distant fielders are hidden and shadows are off, to keep the page smooth.
- With "reduce motion" switched on, the opening shot holds still at contact instead of playing on a loop.
- The batter is a left-hander. This keeps the camera path and layout of the first version while the body stays anatomically correct.
