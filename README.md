# Antarikhya–JEC · The Infinite Odyssey

A Next.js App Router site for the Space Forum of Jorhat Engineering College. The project uses React, TypeScript, WebGL 2, Three.js math, local fonts and the forum’s own assets. The journey works without a GPU through a still-image presentation.

![The opening view of Earth](docs/odyssey/hero.jpg)

## Run locally

The verified environment used Node 24.18.0 and npm 12.2.3 on Windows. In a fresh checkout, install from the existing lockfile.

```sh
npm ci
npm run dev
```

Open [the homepage](http://localhost:3000) or [the standalone Observatory](http://localhost:3000/observatory?body=moon). No API key is needed. The default metadata origin is set in `src/constants/site.ts`.

## Verify

```sh
npm run lint
node --test tests/*.test.mjs
npm run build
npm start
```

The tests use Node’s native TypeScript support. The app uses its existing Next.js scripts.

## Visit and edit

- Use the top menu for direct chapter links and motion preferences. Sound is opt-in. Drag a world to rotate it. Scroll the page normally. Open the Observatory to zoom, change viewing angle, inspect a landmark or adjust lunar lighting. The eye button hides the controls.
- Use the arrow keys or on-screen buttons to turn a body. Use plus and minus to zoom. Escape closes dialogs. The standalone viewer accepts `?body=` with `sun`, `mercury`, `venus`, `earth`, `moon`, `mars`, `jupiter`, `saturn`, `uranus`, `neptune` or `hole`.
- In **Discover**, open the chapter menu for formation, historical records, missions, diagrams and sources. Select **Compare** to put two Solar System bodies on a common radius scale and calculate weight in newtons.
- In **Simulate**, select a planet to track it. Change speed, step by a day, drag the timeline, or type a UTC date in 1800–2050. Settings include true distance, layers and a light-time ruler. The book opens ten lessons. See the [Observatory report](docs/observatory.md) for data, file locations, model errors, asset details and validation.
- At [Take the controls](http://localhost:3000/#observatory), drag to rotate the original spacecraft. The orbit button switches the drag target to the camera. Reset restores the inspection angle.
- Edit the club story and event descriptions in `src/odyssey/Story.tsx`. The history, session rosters, newsletter records and email helper live in `src/odyssey/content.ts`. Add a session with the same structure to activate the session selector. Put verified issue files under `public` and add their title, date and public path to `issues` to enable read and download links.
- The camera path is in `src/odyssey/scene.ts`. Keep its chapter order in sync with the section IDs. Rendering and controls are in `director.ts`, `renderer.ts` and `shaders.ts`. The older home and scene components are preserved for reference. See [implementation and QA notes](docs/odyssey.md) for the active file list, open content questions, measurements and limitations.
