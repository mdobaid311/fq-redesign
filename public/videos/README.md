# Hero background video

Drop the hero background video here as `hero.mp4` (H.264, muted-friendly, ~10–20s loop,
1920×1080, ideally under 8 MB). The home hero (`src/components/home/Hero.tsx`) will
automatically fade it in over the cinematic still fallback once it can play.

Good subject matter: aircraft pushback / GSE on tarmac, container handling, rail depot —
dark, industrial footage grades best under the navy/yellow overlay.

If the file is missing the hero silently falls back to the animated still — nothing breaks.
