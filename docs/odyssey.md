# The Infinite Odyssey

Implementation and local review, 13 December 2026

[Desktop opening](odyssey/hero.jpg) · [Phone](odyssey/phone.jpg) · [Tablet](odyssey/tablet.jpg) · [All review frames](odyssey/)

## Release notes for the forum

- **Please confirm whether “Ritu Raj Bora” under Student Advisors and “Rituraj Bora” under Telescope Heads refer to the same person.** The site retains both spellings and associates roles by exact roster text. The directory reports assignments, without asserting how many distinct people the two spellings represent.
- The 2026–27 data contains three overall coordinators, nine advisor assignments and nine departments. The 67 assignments were compared programmatically against the supplied lists in order, including the multiple roles. All matched. The supplied history takes priority over the old 2023 workshop entry. The current site omits older unverified totals, the older undated team list and the undated “Coming Soon” workshop.
- No identified portraits, newsletter PDFs, verified covers, club-specific social URLs or recruitment status were present. The site uses initials, an archive enquiry and the existing address `antarikhya@jec.ac.in`. The archive will show read and download actions when verified issues are added. The email address and canonical origin are inherited. Deliverability and ownership were not verified. No email was sent.
- Astro Night, HackVita 4.0 and the four project names come from the existing working site. The gallery identifies the campus image as an illustration and Astro Night as event artwork. No workshop, Technovus or planetarium photographs were present. No generated student images were used.
- Local implementation only. Nothing was deployed or committed. Run `npm ci` in a fresh checkout, then `npm run dev`. For production use `npm run build` followed by `npm start`. See [README](../README.md).

## Audit and design

I inventoried the source tree, routes, configuration, packages, local documentation, assets, font licenses, scene code, shaders, forms and links before editing. I ran the working tree with its existing edits and captured [the baseline](odyssey/baseline.jpg). The old homepage composited a single orthographic plate, replaced it at chapter boundaries and disabled the live renderer on narrow screens. The hero Earth had no drag control. Several overlapping navigation, scroll and animation systems made movement difficult to coordinate. The old desktop timeline also contradicted the supplied history.

The new opening uses an open-apex wordmark drawn for this site, the forum’s original mark, a low Earth horizon and a small crescent. The warm terminator, night lights and blue limb separate the wordmark from the world. The primary reading paths alternate sides around the planets. Native document scroll sets camera progress, while the history path and department map use selectable stars with separate text views. The club appears in server-rendered HTML before the interactive canvas is ready.

## Active files

| Path | Work |
| --- | --- |
| `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/observatory/page.tsx` | Updated App Router entry points, metadata, local type, styles and body selection |
| `next.config.ts` | Hid the idle development badge |
| `src/odyssey/Odyssey.tsx`, `Wordmark.tsx`, `Viewer.tsx` | New navigation, editorial mark, preferences, audio, viewer controls and information |
| `src/odyssey/Story.tsx`, `Maps.tsx`, `content.ts` | New chapters, activities, history, department map, roster, contact and newsletter data |
| `src/odyssey/director.ts`, `scene.ts` | New clock, measured chapter positions, projection paths, hit tests, drag, camera and adaptive quality |
| `src/odyssey/renderer.ts`, `shaders.ts` | New WebGL 2 renderer, seeded star atlas, texture loading, optical shading and context handling |
| `src/odyssey/screen.css`, `story.css` | New responsive art direction, glass surfaces, typography, transitions, still views and motion preferences |
| `src/components/home/GalleryExperience.tsx` | Extended existing filters and lightbox with captions, campus illustration, preloading and swipe support |
| `src/components/journey/ChapterPlate.tsx` | Removed redundant ARIA and stale lint suppression in the preserved legacy component |
| `public/odyssey/` | New 4K Earth day, night and cloud derivatives, reduced Milky Way map, desktop and portrait stills, and sharing image |
| `tests/odyssey.test.mjs`, `docs/odyssey.md`, `docs/odyssey/*.jpg`, `README.md` | New regression tests, report and captures, updated project instructions |

No application dependencies were added. Existing package and lockfile edits were preserved. Playwright Core, axe-core and Prettier were installed in a temporary review directory outside the project. The existing satellite component, native dialog wrapper, logo component, about and event data, landmark coordinates, sitemap, robots rules and ABC page were retained. The old reconstruction notes and unused prior entry components remain historical references.

## Rendering and interaction

- A fixed WebGL 2 canvas draws the shared universe. GLSL computes perspective sphere surfaces analytically and intersects the Saturn ring plane. This keeps the large horizon smooth. Three.js quaternions compose camera, authored orientation, pointer, ambient and persistent drag offsets. Depth and celestial sizes are illustrative. Each body has its own projected position and focal scale.
- The director maps measured section positions to reversible keyframes, applies small velocity-dependent banking and damped parallax, and handles pointer capture, hit testing, inertia, reduced motion, tab visibility, DPR changes, loss and restoration of the GL context. Idle drift is rate limited. Settled text-only views stop drawing. The existing CubeSat inspector remains a separate on-demand React Three Fiber canvas.
- Stars use two samples of a seeded atlas. The nebula uses warped astronomical textures. The black hole uses a bent star field, changing viewing angle, differential band motion, lensed arcs and asymmetric light. These are artistic approximations. Lunar relief is estimated from tonal differences. The model has no measured terrain elevations or real-time ephemeris.
- The Observatory can open above the current chapter or at `/observatory`. Body changes pull back and approach the next subject. Mouse, touch, keyboard and button controls support rotation, orbit, bounded zoom and reset. Earth landmarks have coordinates and a surface marker. The Moon has a movable light. The eye control clears the interface for quiet observation. Fullscreen is offered on supporting browsers. The main page never captures the wheel for zoom.
- The artwork uses native text controls over layered translucent surfaces with pointer highlights, edge lighting, blur and subtle movement. These are CSS optical effects without a physical glass refraction pass. Ambient Web Audio tones are optional and start off. No external soundtrack or video is loaded.
- The site provides a skip link, focus rings, keyboard access, native modal focus trapping and return, gallery arrows, Escape, non-drag controls, a searchable directory, complete history text, direct anchors and a motion toggle. Reduced motion suppresses camera interpolation between chapters, cursor effects and inertia. The still fallback uses local images and keeps text and navigation available. Model manipulation requires WebGL 2.

## Asset and information checks

The original files were kept. The 8192 × 4096 Earth maps, 8192 × 4096 lunar map, 4096 × 2048 Saturn map and 8192 × 4096 Milky Way are equirectangular. The 8192 × 500 ring source includes alpha. The on-disk image metadata showed standard orientation. The renderer uses sRGB storage for photographic body maps and linear data channels for clouds and normals. UV wrapping and periodic derivatives handle the longitude seam. Anisotropy and mipmaps are used where appropriate. Existing 2K assets load first. Larger Earth and lunar maps are requested selectively. The original HDR and large originals remain available outside the opening load.

The existing logo, `satellite.glb`, local fonts with OFL notices, Astro Night artwork, observing illustration, planet discs, event-horizon still and sky fields were reused. The new fallback stills and sharing image were captured from the site’s renderer. No separate lunar height, roughness, displacement or bump assets were found.

The Observatory’s astronomical descriptions and measurements were checked against NASA’s [Earth facts](https://science.nasa.gov/earth/facts/), [Moon facts](https://science.nasa.gov/moon/facts/), [Saturn facts](https://science.nasa.gov/saturn/facts/) and [black hole anatomy](https://science.nasa.gov/universe/black-holes/anatomy/). The old fixed Saturn moon count was omitted.

## Validation and limitations

| Check | Result |
| --- | --- |
| Next.js 16.5.0 production build | Passed including TypeScript and generation of eight static outputs. The Observatory uses dynamic search parameters. |
| `npm run lint` | Passed with zero errors or warnings |
| `node --test tests/odyssey.test.mjs` | Four passed. Node 24 reports an informational warning about inferring ESM for TypeScript in a package without a module type. |
| Browser routing | Home, named anchors, mid-page reload, direct Observatory selection, standalone return, ABC, robots, sitemap and sharing image checked. The in-page Observatory returned within one pixel of its opening position. |
| Motion | Inspected 111 captured Chromium screencast frames by sampling the sequence. Verified pointer response, Earth, Moon and Saturn drags, release, immediate and reverse scroll, viewport changes, orbit, zoom and reset. |
| Touch emulation | CDP touch input activated rotation, a vertical gesture scrolled 235 CSS pixels and two fingers zoomed the model. Inspected phone and tablet frames. |
| Content | Selected a milestone, opened full history, chose Astronomy, searched Hrimaanjay, filtered to Newsletter, opened a profile and returned to the filtered directory. Gallery next and Escape, keyboard focus and menu navigation worked. |
| Accessibility | axe-core returned zero violations for the tested WCAG A/AA rule sets on the reduced-motion homepage, Observatory dialog and directory. This is a partial automated check. A full assistive-technology review remains outstanding. |
| Failure cases | Delaying Earth textures by 3.8 seconds left the poster visible before live promotion. WebGL-disabled browsing and standalone facts worked. Synthetic context loss and restore returned to the live view. |
| Responsive review | Checked 320 × 568, 375 × 812, 390 × 844, 768 × 1024, 844 × 390, 1024 × 768, 1366 × 768, 1920 × 1080 and 2560 × 1440 for horizontally clipped text or controls. None were reported in the fallback sweep. Live views were inspected separately on desktop, tablet and phone. |

The final production sample used Chromium 131.0.6778.33 headless on Windows, localhost, 1280 × 800 CSS pixels, ANGLE Vulkan SwiftShader software rendering. PerformanceObserver recorded LCP at 242 ms and CLS of 0.00010. The first canvas draw call occurred at 573 ms. The sum of resource transfer sizes two seconds after live activation fell from 8,550,735 to 5,580,634 bytes after deferring the 4K lunar texture.

During a continuous pointer sweep, 66 canvas submissions averaged **15.2 draws per second** at a dynamically reduced width of 768 pixels. Recorded event durations in that sample were 264, 104 and 104 ms. Draw submissions and event samples do not establish display FPS or field INP. The software renderer fell below the 60 FPS goal and one event exceeded 200 ms. No discrete-GPU, physical phone, Firefox or Safari benchmark was available. No production-network or field performance claim is made.

The review found and corrected a star atlas alpha error, text collisions, inadvertent text selection during drag, a final-chapter indexing error and a resize frame that could clear the canvas. The existing satellite viewer emits a Three.js Clock deprecation warning through the installed rendering stack. Chromium also logged readback warnings during capture. Gallery swipe and fullscreen were implemented but have not been verified on physical devices.

## Review frames

[Opening](odyssey/hero.jpg) · [Pointer](odyssey/pointer.jpg) · [Drag](odyssey/drag.jpg) · [Release](odyssey/release.jpg) · [Departure](odyssey/departure.jpg) · [Orbit](odyssey/orbit.jpg) · [Moon](odyssey/moon.jpg) · [History](odyssey/history.jpg) · [Ring plane](odyssey/ring-plane.jpg) · [Saturn](odyssey/saturn.jpg) · [Satellite](odyssey/satellite.jpg) · [Observatory](odyssey/observatory.jpg) · [Landmark](odyssey/landmark.jpg) · [Leadership](odyssey/leadership.jpg) · [Departments](odyssey/departments.jpg) · [Directory](odyssey/directory.jpg) · [Profile](odyssey/profile.jpg) · [Gallery](odyssey/gallery.jpg) · [Nebula](odyssey/nebula.jpg) · [Event horizon](odyssey/event-horizon.jpg) · [Invitation](odyssey/invitation.jpg) · [Pinch zoom](odyssey/pinch.jpg) · [Fallback](odyssey/fallback.jpg)
