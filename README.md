# Skybound
An original single-player browser platformer. Three procedural floating-island courses, an explorer character, checkpoints, run timers, touch controls and local personal bests. Built with Three.js and Vite; the surrounding legacy PHP project is not used or modified.

## Run
Requires Node.js 18.20+ (Node 22 recommended).

```sh
npm install
npm run dev
```

## Check and build
```sh
npm test
npm run build
npm run preview
```

## Play
WASD or arrows to move, Space to jump, R to return to the checkpoint, Escape to pause. Small screens show touch controls. Select a course then Begin adventure. Reach each coral flag and finish on the island with the stone arch. Falling returns to the last checkpoint. Continuing a course starts a new timer; checkpoint runs cannot set a full-course personal best. Local times are casual personal bests, not verified competitive scores.

Progress is stored in this browser's localStorage. No account, database, secrets or external game server is required. No Supabase connection is configured. Storage restrictions or clearing browser data can remove progress.

## Deploy to Vercel
Import the repository and set **Root Directory** to `skybound`. Framework: Vite. Build: `npm run build`. Output: `dist`. No environment variables are needed.

## Visual direction
Warm ivory, deep teal and coral; floating sandstone islands, cypress-like trees and an orange-caped explorer. All 3D scenery is generated locally. The game interprets the approved concept art in a lightweight stylized form; it does not contain the illustration's high-detail models.

## Local demo
On the development server, open `/?demo=mistakes` for automated play with two deliberate falls per course, or `/?demo=clean` for a clean run. Click Begin adventure. The controller uses normal movement and jumping; results are local automated runs. Demo mode is disabled in production builds.

## Graphics
Each horizon has a distinct palette: First Light uses meadow greens and warm sandstone; Cloudstep uses blue mist and pale ruins; the Old Observatory uses sunset skies, watchtowers and emissive crystals. Cliff layers, flowers, backpack details, animated cape, drifting clouds, landing dust and checkpoint rings are generated locally. Landing markings are flat and collision surfaces are unchanged. Repeated geometry is shared, flowers are instanced, and devices narrower than 700px at startup use fewer scenery objects, lower pixel density and smaller shadow maps. Physical-device performance has not been benchmarked.

## Difficulty progression (course revision 2)
First Light has 10 jumps, broad 2.35-unit-radius landings, gentle turns and four recovery flags. Cloudstep has 16 jumps, 1.65-unit-radius landings, longer jumps and three recovery flags. The Old Observatory has 22 jumps, 1.3-unit-radius landings, sharper zigzags, variable climbs and two recovery flags. Finish islands remain broad. The same movement and jump physics apply everywhere. Revision 2 saves use `skybound-save-v2`; previous course records remain stored under the old key and are not compared with the new layouts.
