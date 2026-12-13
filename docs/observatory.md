# Antarikhya–JEC Observatory · Phase II

Local implementation and review · 13 December 2026

[Open Earth](http://localhost:3000/observatory?body=earth) · [Open Saturn](http://localhost:3000/observatory?body=saturn) · [Inspect the spacecraft](http://localhost:3000/#observatory)

## What changed

**Explore** keeps the existing analytical WebGL sphere, ring-plane and black hole renderer. A scrollable atlas, arrow keys and a native selector address eleven objects. The eye control hides the interface. Drag, orbit, pinch, keyboard rotation, zoom, spin rate, reset, fullscreen, Earth landmarks, lunar illumination, Saturn ring visibility, Venus layers and projected axes are available where applicable. The viewer can open in the existing dialog or as a standalone route.

**Discover** keeps the selected object in view beside a chapter reader, with a lower reading area on phones. Eleven profiles include history, origins, internal models, observation records, unresolved questions and sources. Thirty-one mission and observatory records include agency or collaboration, launch or ground programme, encounters, purpose, findings or intended work, and status. Mission status follows published records checked on the date above. Some entries document a milestone or published detection rather than current spacecraft health.

The chapter menu links to selectable schematic layers, seasonal illumination, lunar phases and a lensing diagram. The comparison lab uses linear mean radii with a shared magnifier and computes weight in newtons as mass in kilograms times reference gravity. Measurements have alternate units. Gravity on giant planets is referenced to an equatorial pressure level. No unique mass or radius is assigned to the generic black hole.

**Simulate** opens the Orrery with the selected Solar System body. From the deep-space exhibit it opens on Earth. The simulation starts paused and keeps its time when leaving the mode inside one Observatory session. It supports signed playback, stepping, a timeline, UTC date input, Now and a reset to J2000. Presets use 30 days for the month-like step and 365.25 days per year. Camera choices include overview, ecliptic, top-down, free and tracking. An independent Three.js layer appears over the existing sky during simulation and is disposed on exit.

The grid, orbit paths, labels, axes, velocity directions, apsides, past path, lunar orbit and measurement line are individually selectable. The past path samples the previous eighth of the selected orbit, even when running backward. The Moon’s path follows Earth. Distances and one-way vacuum light times use uncompressed 3D coordinates at a single instant. The ten activities cover free fall, Kepler’s laws, seasons, day and night, phases, eclipse geometry, apparent retrograde motion, scale, planet families and orbital years.

**Take the controls** now uses the preserved [satellite GLB](../public/models/satellite.glb). Its Sketchfab root contains a transformed group and two meshes with 7,293 and 494 position entries. Both original double-sided materials retain base colour, normal and metallic/roughness maps, six embedded 1024² images in total. The long dimension spans about 4.062 model units before centring and normalization. There are no animation clips or independent deployment joints. The model is educational. The site makes no launch claim.

The scroll path approaches from an oblique angle, banks into a three-quarter composition, holds for inspection and recedes. A separate camera offset, pointer, quaternion drag, damped velocity and bounded zoom blend out during departure. The original model hierarchy stays intact. The Projects chapter, presentations, links and anchor are removed. Measured scroll stops map back to the existing later keyframes. Events retains Saturn, as do Explore and the Orrery. Club history, workshops, team records and gallery data remain in place.

## File map

| Files | Purpose |
| --- | --- |
| New under `src/odyssey/astro/` | `Controls.tsx`, `Discover.tsx`, `Diagrams.tsx`, `Simulator.tsx`, `Lessons.tsx` and `observatory.css` implement the interface and activities. |
| New under `src/odyssey/astro/` | `profiles.ts`, `missions.ts`, `references.ts`, `measurements.ts` hold the scientific material. `physics.ts` contains the clock and vectors. `orrery.ts` manages the 3D scene. |
| Updated under `src/odyssey/` | `Odyssey.tsx`, `Viewer.tsx`, `Story.tsx`, `scene.ts`, `director.ts`, `renderer.ts`, `shaders.ts`, `screen.css`, `story.css` integrate the viewer, navigation, timeline and spacecraft. |
| Updated under `src/app/` | `observatory/page.tsx` accepts the full collection. Legacy project presentation and styles were removed from `HomeClient.tsx`, `globals.css` and `journey.css`. |
| Spacecraft | `src/components/home/ProjectSatellite.tsx` became `Spacecraft.tsx`. `SatelliteView.tsx` retains GLB loading, on-demand rendering and environment lighting. |
| Older references cleaned up | `src/constants/{footer,navigation}.ts`, `src/components/layout/{Footer/Footer,Navbar/NavBar}.tsx`, `src/components/home/ScrollReveals.tsx`, `src/components/space/{SpaceEnvironment,OpticalPointer}.tsx` and `src/providers/smooth-scroll.ts`. |
| Assets and validation | New `public/odyssey/atlas/`, `tests/astronomy.test.mjs`, `tests/horizons.json` and this report. Updated `README.md`. No original assets or other files removed. |

This inventory describes the expansion across the working session, including changes already present in local history. The newer Earth surface, limb antialiasing and footer credit edits were retained. No new runtime dependencies or external calls are required for the simulation.

## Texture audit

All seven supplied maps are standard orientation, 2:1 sRGB JPEGs with 4:4:4 chroma. The new WebP derivatives total 9,697,774 bytes across 29 files. A 256-pixel preview serves the atlas, followed by a 1024-pixel base and 2048 or 4096-pixel inspection maps for new bodies. Existing Earth, Moon and Saturn assets supply their own higher resolutions. The measured dimensions determine the available levels.

| Source under `public/textures` | Dimensions | Treatment |
| --- | --- | --- |
| `sun/8k_sun.jpg` | 4096 × 2048 | Luminous photosphere, differential motion, granulation, filaments, chromospheric rim and corona. Illustrative activity. |
| `mercury/8k_mercury.jpg` | 8192 × 4096 | Warm mineral tones, directional relief estimated from brightness. |
| `venus/8k_venus_surface.jpg` | 8192 × 4096 | Coloured surface illustration. No measured Venus cloud map was supplied. The separate pale cloud layer uses a warped cloud pattern for illustration. |
| `mars/8k_mars.jpg` | 8192 × 4096 | Rust-coloured albedo, estimated relief and thin limb. Landmarks described in text because longitude registration is unverified. |
| `jupiter/8k_jupiter.jpg` | 4096 × 2048 | Oblate shape, Red Spot, moving bands. |
| `uranus/2k_uranus.jpg`, `neptune/2k_neptune.jpg` | 2048 × 1024 | Sideways orientation, pale cyan and enhanced blue respectively. |
| `earth/{earth_day,earth_night,clouds,earth_normal}.jpg` | 8192 × 4096 | Existing 2K WebPs, selective 4K day, night and clouds in `public/odyssey`. Normal and cloud channels use linear data sampling. |
| `moon/moon_8k.jpg` | 8192 × 4096 | Existing 2K and 4K maps, tonal relief. |
| `saturn/saturn.jpg`, `saturn/saturn_ring.png` | 4096 × 2048 and 8192 × 500 | Existing 2K WebPs with ring alpha, shadows and separate ring-plane intersections. |
| `sky/milkyway.jpg` and sky WebPs | 8192 × 4096 original | Existing reduced galaxy, nebula field, stellar atlas and event-horizon fallback. The live hole uses a shader. |

Photographic samples use sRGB storage. Longitude wrap and corrected periodic derivatives reduce seam artifacts. No additional height maps, measured solar events or giant-planet weather data were supplied. The homepage uses a separate shader variant to avoid running the extra materials. All new Explore surfaces share one resident GL slot and a small decoded-image cache. The next object can be prefetched. Mobile and data-saving policies limit high-resolution loads. WebP compresses transfers. GPU storage uses ordinary mipmapped textures, without a dedicated transcode pipeline.

## Model and evidence

- [NASA planetary fact sheets](https://nssdc.gsfc.nasa.gov/planetary/factsheet/) and [JPL physical parameters](https://ssd.jpl.nasa.gov/planets/phys_par.html) supply rounded measurements. [JPL discovery circumstances](https://ssd.jpl.nasa.gov/sats/discovery.html) take precedence over older summary counts. Satellite sizes and distances come from [JPL physical parameters](https://ssd.jpl.nasa.gov/sats/phys_par/) and [mean elements](https://ssd.jpl.nasa.gov/sats/elem/). Counts are dated snapshots.
- [NASA Science](https://science.nasa.gov/solar-system/facts/), [ISRO Chandrayaan-3](https://www.isro.gov.in/Chandrayaan3.html), [ISRO Mars Orbiter Mission](https://www.isro.gov.in/MarsOrbiterMissionSpacecraft.html), [ISRO Aditya-L1](https://www.isro.gov.in/Aditya_L1.html), [ESA Solar Orbiter](https://www.esa.int/media/solar-orbiter-s-first-close-approach-to-the-sun), [LIGO](https://www.ligo.caltech.edu/news/ligo20160211), [ESO’s EHT release](https://www.eso.org/public/news/eso1907/) and [Hawking’s paper](https://doi.org/10.1007/BF02345020) inform the profiles. The Sources chapter contains per-object links. All 75 distinct URLs in the mission and reference modules responded with HTTP 200 after redirects during review. This checks reachability, not the currency of each record.
- The planetary solution follows [JPL approximate positions, Table 1](https://ssd.jpl.nasa.gov/planets/approx_pos.html), covering 1800–2050. Linear element rates use Julian centuries from J2000. Mean anomaly is mean longitude minus longitude of perihelion. A safeguarded Newton iteration solves E − e sin E = M. Orbital-plane coordinates rotate by argument of perihelion, inclination and node to heliocentric J2000 ecliptic AU. Rendering maps (x,y,z) to (x,z,−y).
- Dates use UTC milliseconds as an approximation to dynamical time. The model omits leap-second conversion and full gravitational perturbations. A simplified precessing geocentric lunar ellipse splits the Earth–Moon barycentre by mass. The Moon rotates at its mean sidereal rate. Spin phases and most pole longitudes are illustrative. At high playback rates fast spin textures are held steady. Discrete orbital sampling may alias. Pause and step for individual configurations.
- Educational mode changes each orbital scale independently and enlarges bodies. Linear mode uses AU and physical radii with marker dots for unresolved objects. The comparison lab uses linear relative mean radii in an artificial arrangement. No live ephemeris, N-body integration, eclipse predictor or general relativity solver is included.

### Independent position samples

[Horizons vector query for Mars](https://ssd.jpl.nasa.gov/api/horizons.api?format=text&COMMAND=4&CENTER=500%4010&EPHEM_TYPE=VECTORS&TLIST=2415021.0%2C2451545.0%2C2460677.0%2C2469808.0&OUT_UNITS=AU-D) shows the retrieval settings. Substitute target IDs 1–8 and 301. The fixture stores the heliocentric geometric vectors in AU. The table gives the Euclidean position difference in km at 12:00 TDB on 1 January of each sampled year. The Earth row compares the Earth–Moon barycentre, and the lunar row compares the heliocentric Moon.

| Target | 1900 | 2000 | 2025 | 2050 |
| --- | ---: | ---: | ---: | ---: |
| Mercury | 1,388 | 1,030 | 722 | 2,448 |
| Venus | 6,840 | 8,112 | 11,188 | 2,057 |
| Earth–Moon barycentre | 3,928 | 2,006 | 3,080 | 4,459 |
| Mars | 23,142 | 8,193 | 18,601 | 69,614 |
| Jupiter | 335,433 | 1,149,745 | 609,716 | 1,127,340 |
| Saturn | 4,395,948 | 3,848,253 | 2,027,858 | 2,993,958 |
| Uranus | 1,220,929 | 1,077,769 | 1,260,925 | 1,048,669 |
| Neptune | 1,042,316 | 1,099,195 | 985,217 | 647,301 |
| Moon | 4,768 | 4,467 | 12,513 | 10,889 |

These samples set regression thresholds only. Other dates can have larger errors. The Mars 2050 residual exceeds the initial 60,000 km inner-planet test threshold. Rechecking the coefficients showed a roughly 59 arcsecond longitude difference at that date. The test retains the original J2000 check and uses body-specific thresholds for the expanded sample. Use Horizons directly for observation planning.


## Verification

| Check | Result |
| --- | --- |
| Production build | Next.js 16.5.0 compiled, completed TypeScript and generated 8/8 static entries. The Observatory route is dynamic. |
| Lint and automated tests | `npm run lint` passed. `node --test tests/*.test.mjs` passed 12/12, including existing role, history, scroll and hit tests. Node emitted a warning about inferring ES module syntax from TypeScript. |
| Scientific checks | Kepler equation residuals within 10⁻¹² radians for the specified cases, circular and elliptical geometry, apsides, period return, coordinate rotations, signed spin, lunar synchronization, pause and reversal, date limits, unit conversions, ratios, gravity, distances, light delay and the 36 vector comparisons above passed. |
| Explore | Loaded and captured all eleven objects in Chromium. Exercised drag, zoom, keyboard selection, rotation, reset, full screen, axis, Venus layers, landmarks and hiding controls. Inspected orientation and seams visually. Exact geodetic alignment remains unverified. |
| Discover | Opened all 149 chapter selections across the eleven profiles, including sources. Checked the solar cutaway and the Moon comparison with Earth. An 80 kg mass gave 129.6 N using the lunar reference value. |
| Simulate | Checked the ten Solar System targets, black hole exclusion, play, pause, 7 days/s reverse, day steps, leap day, keyboard scrub to the lower limit, Now, J2000, all five cameras, both scales, layer controls, Earth–Moon ruler, all ten activities and return to Earth. |
| Homepage | No broken fragment anchors or Projects section found. Opened the viewer over Events and returned to the same scroll position and focused trigger. Exercised spacecraft drag and scroll reversal. Inspected camera orbit, inertia, zoom and reset during development. Simulated WebGL loss and restoration on the homepage. |
| Phone and tablet | Chromium touch emulation at 390 × 844 exercised drag, vertical page scrolling, pinch, reset and section navigation. Reviewed tablet captures at 768 × 1024. WebGL-disabled checks covered all three modes at 320 × 568, 375 × 812, 390 × 844, 768 × 1024, 844 × 390, 1024 × 768, 1366 × 768 and 1920 × 1080. No out-of-bounds fixed controls were reported. Scrollable lists and articles were excluded from that bounds check. |
| Accessibility | Keyboard, Escape, focus return, reduced motion and static fallbacks were exercised. Axe found no violations in the sampled Earth dialog, standalone Explore, Discover, Simulate and settings views for WCAG 2.0/2.1 A and AA tags. This is a sample, with no manual screen reader audit. |

### Visual regression and review frames

The earlier and current production homepages were captured with reduced motion at 1280 × 800. Page height dropped from 11,314 to 10,499 CSS pixels after removing Projects. Mean absolute differences per RGB channel across paired JPEGs on a 0–255 scale were 0.22 for Home, 0.06 for Events, 0.18 for Team, 0.48 for Gallery and 1.12 for Event horizon. Take the controls changed by 16.56. The final Contact frame changed by 12.16, including the separately added footer credit and changed vertical alignment at the bottom of the page. These are visual spot checks, with some compression and animation variation.

- [Opening before](observatory/prehero.jpg) · [Opening after](observatory/finalhero.jpg) · [Events before](observatory/preevents.jpg) · [Events after](observatory/finalevents.jpg)
- [Take the controls before](observatory/preobservatory.jpg) · [Spacecraft after](observatory/productioncraft.jpg) · [Phone](observatory/observatorymobile.jpg)
- [Sun](observatory/vSun.jpg) · [Earth](observatory/vEarth.jpg) · [Jupiter](observatory/vJupiter.jpg) · [Saturn](observatory/vSaturn.jpg) · [Black hole](observatory/vBlackhole.jpg) · [Pinch zoom](observatory/pinch.jpg)
- [Structure](observatory/structure.jpg) · [Comparison lab](observatory/compareMoon.jpg) · [Overview](observatory/overview.jpg) · [True distance](observatory/linear.jpg) · [Lunar phases](observatory/lesson4.jpg)

### Performance and limits

Local production run using Playwright and headless Chromium 131 on Windows with ANGLE Vulkan SwiftShader, 1280 × 800. The browser used software graphics. These timings describe a single local run.

| Homepage measurement | Observed |
| --- | ---: |
| Largest contentful paint | 240 ms |
| First canvas draw call | 562 ms |
| Cumulative layout shift | 0.00010 |
| Resource transfer two seconds after the scene went live | 5,577,604 bytes, previously 5,580,634 |
| Continuous pointer sweep, about four seconds | 14.1 WebGL draw submissions/s, previously 10.5 during development |
| Canvas width during the sweep | 768 pixels with adaptive resolution |
| Longest interaction event captured | 272 ms |

The opening shader now omits the additional materials and can lower its resolution under load. The Observatory keeps a higher resolution floor. During simulator playback the browser delivered 118 animation callbacks over 4.00 seconds. Neither callback counts nor draw submissions establish displayed frame rate. The software renderer showed slow interactions and GPU readback warnings. The spacecraft dependency also emitted a Three.Clock deprecation warning. Physical phones, Safari, Firefox and hardware GPU frame rates remain unverified.

Repeated navigation exposed a document keyboard listener retained by OrbitControls after its canvas was detached. Layout cleanup now runs while the host is attached, cancels animation, disposes resources and releases that renderer’s context. Over nine Playwright locator-driven visits the post-collection heap went from 6.75 to 7.09 MB after the fix, compared with 7.28 to 10.03 MB before it. The locator test still showed rising browser node counters. A separate six-cycle test using direct DOM clicks and forced collection held steady at 381 event listeners, 260 nodes and one remaining homepage canvas on every return. Heap in that test rose from 6.07 to 6.66 MB. These short runs do not rule out long-session or GPU memory growth.

The browser checks were run locally with temporary automation scripts. The repository includes the Node tests, Horizons samples and selected browser captures. To repeat the interactive checks, run the production server using the [README commands](../README.md) and follow the verification table.
