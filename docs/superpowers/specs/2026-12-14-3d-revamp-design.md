# 3D revamp, project refresh and internship update (short design)

Date: 2026-12-14. Approved by Aiman in chat ("read the repos and go ahead").

## Intent

Make the portfolio feel striking for recruiters and collaborators now that the ams OSRAM internship is done:
a 3D hero, a Projects section that reflects the real body of work, and up-to-date status text.

## Goals

- A Three.js hero scene behind the name: a glowing particle form that slowly rotates, leans toward the cursor and tilts on scroll.
- Project cards that tilt in 3D on hover with a moving light highlight.
- Projects drawn from Aiman's GitHub repos, grouped Products / Hackathons / Tools, with a filter.
- Internship shown as completed (May – Dec 2026); hero status says it is finished and he is open to opportunities.

## Non-goals and anti-goals

- No framework change (stays Astro, static, Cloudflare Pages). No React/R3F.
- Text never lives inside WebGL: name, copy and links stay real HTML (readable, searchable, accessible).
- Failure even if it works: a scene that hurts load time or scrolling, motion that ignores reduced-motion, or a blank hero without WebGL.

## Approaches considered

1. **Vanilla Three.js in an Astro `<script>`, lazy-loaded** (picked). Smallest bundle, no new framework, fits the static site.
2. React Three Fiber island. Nicer component model but adds React and an integration for one scene.
3. CSS-only 3D (perspective transforms). Cheap, but not what "make it 3D" asks for.

## Decisions

- Scene loads with a dynamic `import('three')` after first paint; pauses when off-screen or the tab is hidden.
- `prefers-reduced-motion`: one static frame, no animation. Phones/low core count: fewer particles, capped pixel ratio.
- No WebGL: the existing CSS gradient/grid hero stays as the fallback (it is always rendered underneath).
- Card tilt is CSS transforms driven by pointer position, desktop pointers only, off under reduced motion.
- Links: only to sites verified live on 2026-12-14 (neekah.app, wded.org, singgah-perak.pages.dev, shell-recipes.pages.dev) or to public repos. Private repos are described but not linked.
- Left out: SihatJom, Kopi Corner, uEvent (design docs only so far), DS_TEB2043 labs, CleanLine, neekah_planning (part of Neekah).
- Experience adds "Co-Founder & Tech Lead, WDED" (from the WDED site content).

## Left to the builder

Exact particle shape, colours within the existing blue/violet palette, card copy wording.
