# Antarikhya site inventory

The starting point was the running site in the working tree, including its existing local edits. The application uses Next.js App Router, React, TypeScript and Tailwind. Three.js, React Three Fiber, Drei, GSAP, ScrollTrigger and Lenis were already installed.

## Pages and content

| Destination | Content and interactions carried into the rebuild |
| --- | --- |
| Home | Antarikhya, the Space Forum of Jorhat Engineering College. “Explore. Understand. Build beyond.” frames the introduction to this student-led astronomy and space science community. The existing figures are 300+ members, 40+ events and 12+ projects. Visitors can explore the work, join by email or scroll to the introduction. |
| About | Mission, vision and research statements from `src/data/about.ts`. The campus observing illustration retains an explicit illustration caption. |
| Journey | Foundation in 2019, observation nights in 2021, workshops in 2023 and the 2026 future vision. The milestone descriptions come from `src/data/timeline.ts`. |
| Events | Astro Night, observation, October 2026. HackVita 4.0, hackathon, February 2026. Rocket Workshop, date to be announced. Each enquiry opens an email addressed to the forum with the event name in the subject. The available Astro Night photograph shows the Milky Way over the coast. |
| Projects | JEC SatSim covers CubeSat subsystems, communication and operation. Its local satellite preview supports dragging and keyboard rotation. SkyMap, SunTrack and AstroCam retain their sky mapping, solar observation and astrophotography descriptions and email links. |
| Digital observatory | The homepage offers current sky status, the Moon, planets, events and an observation guide. The sky view identifies the simulation and availability of live conditions. The explorer opens directly on the selected body. |
| Gallery | The Milky Way panorama, lunar surface, Saturn, Earth daylight map and Astro Night image retain their captions and categories. Filters, a modal image viewer, previous/next controls, arrow keys, Escape and focus return are available. |
| Team | Ritu Raj Bora, Ayushman Lahon, Arnold Saikia, Ananya Das, Rittam Dutta and Debasish Baishya. Roles, departments and skills come from the original roster. Search and department filters combine and report the result count. |
| Join and footer | Membership and general enquiries use `antarikhya@jec.ac.in`. The footer retains the forum description, exploration and discovery links, copyright, return link and the Jorhat Engineering College address in Jorhat, Assam 785007. |
| `/observatory` | The overview opens Earth, Moon or Saturn by selecting a body or its corresponding button. Each detail view retains the original planetary statistics. Earth includes Mount Everest, the Sahara Desert, the Amazon Rainforest, Antarctica and the Pacific Ocean. Landmarks have a text and coordinates list alongside the interactive globe. |
| `/abc` | The existing ABC page remains reachable and includes a return link. |

The original pages used local data, email links and a client-side search field. The workspace contains dormant prototype components, missing image references, empty data modules and generic social platform URLs. The public routes supply the content inventory above. The original site title, description, keywords and site URL remain in `src/constants/site.ts`.

## Asset inventory

| Subject | Source assets | Rendering |
| --- | --- | --- |
| Moon | `moon_8k.jpg` at 8192 × 4096 and `moon_4k.webp` at 4096 × 2048. Both are equirectangular surface colour maps. | The original procedural UV sphere uses the 4K sRGB map with a rough, nonmetallic material. The audit found no standalone lunar mesh, normal, bump, roughness or elevation map. The static disc is a lit spherical projection sampled from the 8K source. |
| Earth | Day, night, normal and cloud maps, each 8192 × 4096. | The explorer loads 2K derivatives. Day and night supply colour, the normal map supplies surface direction, and the cloud map supplies opacity. |
| Saturn | 4096 × 2048 colour map and 8192 × 500 ring map with transparency. | The explorer uses 2K derivatives. Ring UVs follow distance from the planet. The lower-cost static view samples the same planet and ring maps. |
| Satellite | `public/models/satellite.glb`, 2,624,636 bytes, two meshes, two materials and six embedded images. | The project viewer loads this GLB when approached and centres and lights the supplied model. |
| Environment | 8192 × 4096 Milky Way map and a 68,358,224-byte local HDR environment. | A compact derivative of the star map supplies the background. The source HDR remains available in the workspace. |
| Photography and illustration | Campus observing illustration, Astro Night image and astronaut illustration. | The observing and event images retain their content roles. The supplied astronaut artwork remains available. |
| Typography | Inter, Space Grotesk and IBM Plex Mono. | Local Latin font files and their OFL notices are in `src/lib/type`. |

## Verification

The homepage serves its copy and a lunar poster before the interactive renderer loads. The lunar canvas redraws on scroll and resize. The satellite and planetary inspectors render on demand. Motion preferences apply to both the scrolling controller and the scene choreography.

The before and after captures are in `docs/visual-review`. The original hero entrance was still running in the baseline captures. The redesigned hero shows its text immediately. Browser checks covered all three routes, the seven requested viewport sizes, gallery focus handling, member filtering and search, planetary controls, landmark data, reduced motion and the WebGL-disabled experience. Emailed enquiries were checked by inspecting recipients and subjects.

The live lunar renderer was also checked with the poster hidden and the framing held still. A centre crop of the canvas changed as the page scrolled and matched its initial pixels when scrolling returned to the top.
